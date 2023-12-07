export default function LogoContainer({
  src,
  alt,
  className,
  imgClassName,
  href,
}: {
  src: string;
  alt: string;
  href: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <a
      className={`p-2 py-4 h-18 bg-white rounded-md opacity-60 flex flex-col justify-center items-center logoContainer ${className}`}
      href={href}
      target="_blank"
    >
      <img src={src} alt={alt} className={imgClassName} />
    </a>
  );
}
