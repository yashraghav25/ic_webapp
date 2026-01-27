import Image from "next/image";

type Props = {
  name: string;
  role: string;
  description?: string;
  image: string;
};

export default function TeamCard({ name, role, description, image }: Props) {
  return (
    <div className="bg-[#1A1A1A]">
      <div className="relative aspect-[4/3] w-full grayscale">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>

      <div className="p-4">
        <h4 className="text-sm font-semibold uppercase text-white">
          {name}
        </h4>
        <p className="text-xs text-gray-400 uppercase mt-1">{role}</p>
        {description && (
          <p className="text-xs text-gray-300 mt-3 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
