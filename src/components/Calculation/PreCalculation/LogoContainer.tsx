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
      className={`h-18 logoContainer flex flex-col items-center justify-center rounded-md bg-white p-2 py-4 opacity-60 ${className}`}
      href={href}
      target="_blank"
    >
      <img src={src} alt={alt} className={imgClassName} />
    </a>
  );
}
