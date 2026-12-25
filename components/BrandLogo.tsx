import Image from "next/image";

export function BrandLogo() {
  return (
    <span className="flex items-center">
      <Image
        src="/Fast-logo.png"
        alt="Fast Car Wash Auto Care"
        width={260}
        height={80}
        priority
        className="h-12 w-auto object-contain mix-blend-screen sm:h-14"
      />
    </span>
  );
}
