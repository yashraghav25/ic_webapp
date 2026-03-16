import smtplib
import pandas as pd
import time
import re
import csv
import os
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

# ================= CONFIG =================

SMTP_SERVER = "smtp.hostinger.com"
SMTP_PORT = 587

SENDER_EMAIL = "admin@stemvibe.org"
SENDER_PASSWORD = "Zoctim@69"

SUBJECT = "Integral Cup 2026 – Selection Confirmation"

DELAY = 1
BATCH_SIZE = 10
COOLDOWN = 30
RATE_LIMIT_SLEEP = 3600

MAX_RETRIES = 2

LOG_FILE = os.path.join(os.path.dirname(__file__), "email_log.csv")

START_FROM_INDEX = 0

# Set to True for test mode (only sends to TEST_EMAIL)
TEST_MODE = False
TEST_EMAIL = "raghavyash25@gmail.com"

# ================= EMAIL VALIDATION =================

def is_valid_email(email):
    regex = r'^[\w\.-]+@[\w\.-]+\.\w+$'
    return re.match(regex, email)

# ================= LOAD HTML =================

html_path = os.path.join(os.path.dirname(__file__), "..", "public", "preview.html")
with open(html_path, "r", encoding="utf-8") as f:
    base_html = f.read()

# ================= LOAD DATA =================

xlsx_path = os.path.join(os.path.dirname(__file__), "..", "public", "Registration.xlsx")
df = pd.read_excel(xlsx_path)

required_columns = [
    "email",
    "fullName",
    "centre1",
    "applicationId",
    "track1",
    "track2",
    "track3"
]

for col in required_columns:
    assert col in df.columns, f"'{col}' column missing from Excel. Available columns: {list(df.columns)}"

df = df.dropna(subset=["email"])
TOTAL = len(df)

if TEST_MODE:
    print(f"=== TEST MODE: Will send 1 test email to {TEST_EMAIL} using first row data ===")
else:
    print(f"Starting mailer: {TOTAL} recipients")

# ================= LOG SYSTEM =================

def log_email(email, status, error=""):
    with open(LOG_FILE, "a", newline="") as f:
        writer = csv.writer(f)
        writer.writerow([email, status, error])

# create log header if file empty
try:
    with open(LOG_FILE, "x", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["email", "status", "error"])
except:
    pass

# ================= SMTP CONNECT =================

def connect_smtp():
    print("Connecting SMTP...")
    server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=30)
    server.starttls()
    server.login(SENDER_EMAIL, SENDER_PASSWORD)
    print("SMTP connected")
    return server

server = connect_smtp()

# ================= SEND LOOP =================

sent_in_batch = 0

if TEST_MODE:
    # Send ONE test email using the first row's data
    row = df.iloc[0]
    name = str(row["fullName"]).strip() if pd.notna(row["fullName"]) else "there"
    center = str(row["centre1"]).strip()
    reg_no = str(row["applicationId"]).strip() if pd.notna(row["applicationId"]) else "-"
    track1 = str(row["track1"]).strip() if pd.notna(row["track1"]) else "-"
    track2 = str(row["track2"]).strip() if pd.notna(row["track2"]) else "-"
    track3 = str(row["track3"]).strip() if pd.notna(row["track3"]) else "-"

    html_content = base_html
    html_content = html_content.replace("{{name}}", name)
    html_content = html_content.replace("{{center_preference_1}}", center)
    html_content = html_content.replace("{{applicationId}}", reg_no)
    html_content = html_content.replace("{{track1}}", track1)
    html_content = html_content.replace("{{track2}}", track2)
    html_content = html_content.replace("{{track3}}", track3)

    msg = MIMEMultipart("alternative")
    msg["From"] = "STEMvibe <admin@stemvibe.org>"
    msg["To"] = TEST_EMAIL
    msg["Subject"] = SUBJECT

    msg.attach(MIMEText("Integral Cup 2026 – Selection Confirmation", "plain"))
    msg.attach(MIMEText(html_content, "html"))

    try:
        server.sendmail(SENDER_EMAIL, TEST_EMAIL, msg.as_string())
        print(f"✅ TEST email sent to {TEST_EMAIL}")
        log_email(TEST_EMAIL, "test_sent")
    except Exception as e:
        print(f"❌ Failed to send test email: {e}")
        log_email(TEST_EMAIL, "test_failed", str(e))

else:
    # Full send mode
    for i in range(START_FROM_INDEX, TOTAL):

        row = df.iloc[i]
        email = str(row["email"]).strip()

        if not is_valid_email(email):
            print(f"Invalid email skipped: {email}")
            log_email(email, "invalid")
            continue

        name = str(row["fullName"]).strip() if pd.notna(row["fullName"]) else "there"
        center = str(row["centre1"]).strip()
        reg_no = str(row["applicationId"]).strip() if pd.notna(row["applicationId"]) else "-"
        track1 = str(row["track1"]).strip() if pd.notna(row["track1"]) else "-"
        track2 = str(row["track2"]).strip() if pd.notna(row["track2"]) else "-"
        track3 = str(row["track3"]).strip() if pd.notna(row["track3"]) else "-"

        html_content = base_html
        html_content = html_content.replace("{{name}}", name)
        html_content = html_content.replace("{{center_preference_1}}", center)
        html_content = html_content.replace("{{applicationId}}", reg_no)
        html_content = html_content.replace("{{track1}}", track1)
        html_content = html_content.replace("{{track2}}", track2)
        html_content = html_content.replace("{{track3}}", track3)

        msg = MIMEMultipart("alternative")
        msg["From"] = "STEMvibe <admin@stemvibe.org>"
        msg["To"] = email
        msg["Subject"] = SUBJECT

        msg.attach(MIMEText("Integral Cup 2026 – Selection Confirmation", "plain"))
        msg.attach(MIMEText(html_content, "html"))

        retry_count = 0

        while retry_count <= MAX_RETRIES:
            try:
                server.sendmail(SENDER_EMAIL, email, msg.as_string())

                print(f"[{i+1}/{TOTAL}] ✅ Sent to {email}")
                log_email(email, "sent")

                sent_in_batch += 1
                time.sleep(DELAY)
                break

            except smtplib.SMTPRecipientsRefused:
                print(f"Invalid mailbox: {email}")
                log_email(email, "invalid mailbox")
                break

            except smtplib.SMTPResponseException as e:

                print(f"SMTP {e.smtp_code} for {email}")

                if e.smtp_code in (421, 451):

                    print("Rate limit hit. Cooling down...")

                    try:
                        server.quit()
                    except:
                        pass

                    time.sleep(RATE_LIMIT_SLEEP if e.smtp_code == 451 else 20)
                    server = connect_smtp()

                else:
                    retry_count += 1
                    print(f"Retry {retry_count} for {email}")
                    time.sleep(5)

            except smtplib.SMTPServerDisconnected:

                print("Disconnected. Reconnecting...")

                try:
                    server.quit()
                except:
                    pass

                time.sleep(10)
                server = connect_smtp()

        if retry_count > MAX_RETRIES:
            print(f"❌ Failed permanently: {email}")
            log_email(email, "failed")

        # ===== Batch cooldown =====

        if sent_in_batch >= BATCH_SIZE:

            print("Batch cooldown...")

            try:
                server.quit()
            except:
                pass

            time.sleep(COOLDOWN)
            server = connect_smtp()
            sent_in_batch = 0


# ================= DONE =================

try:
    server.quit()
except:
    pass

print("All emails processed.")
