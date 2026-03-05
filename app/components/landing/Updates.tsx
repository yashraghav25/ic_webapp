import { UPDATES } from "../../../constants/updates";

function Updates() {
  // Split updates by type
  const videos = UPDATES.filter((u) => u.type === "video");
  const blogs = UPDATES.filter((u) => u.type === "blog");

  return (
    <section className="updates-section w-full bg-[#0F0F0F] flex flex-col items-center justify-center px-8 py-20 relative">
      <h2 className="landing-subheading mb-10 text-left w-full pl-0 md:pl-2">
        Latest <span className="text-[#F33F3F]">Updates</span>
      </h2>
      <div className="updates-grid-container w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Videos (Left Column) */}
        <div className="col-span-1">
          <div className="updates-category-label font-switzer">
            <span>Videos</span>
            <div className="updates-category-underline" />
          </div>
          {videos.map((update) => (
            <div className="updates-card" key={update.id}>
              <div className="updates-meta-row font-switzer">
                <span className="updates-dot" />
                <span className="updates-date">{update.date}</span>
              </div>
              {update.image ? (
                <img src={update.image} alt="" className="updates-thumb" />
              ) : (
                <div className="updates-thumb updates-thumb-placeholder" />
              )}
              <div className="updates-card-content">
                <div className="updates-title">{update.title}</div>
                <div className="updates-description">{update.description}</div>
              </div>
              <div className="updates-card-footer">
                <div className="updates-divider" />
                <a className="updates-read-more" href={update.link}>
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
        {/* Blogs (Right Columns, up to 4 cards in 2x2 grid) */}
        <div className="col-span-2">
          <div className="updates-category-label updates-category-label--blogs font-switzer">
            <span>Blogs</span>
            <div className="updates-category-underline" />
          </div>
          <div className="updates-blog-grid grid grid-cols-1 lg:grid-cols-2 gap-6 font-switzer">
            {blogs.slice(0, 4).map((update) => (
              <div className="updates-card" key={update.id}>
                <div className="updates-meta-row">
                  <span className="updates-dot" />
                  <span className="updates-date">{update.date}</span>
                </div>
                <div className="updates-card-content">
                  <div className="updates-title">{update.title}</div>
                  <div className="updates-description">
                    {update.description}
                  </div>
                </div>
                <div className="updates-card-footer">
                  <div className="updates-divider" />
                  <a className="updates-read-more" href={update.link}>
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* <a href="/news" className="updates-view-all">
        View All News
      </a> */}
    </section>
  );
}

export default Updates;
