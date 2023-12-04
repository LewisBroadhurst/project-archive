
export default function LogoContainer({src, alt, className, imgClassName}: {src: string, alt: string, className?: string, imgClassName?: string}) {

    return <div 
        className={`p-2 py-4 h-18 bg-white rounded-md opacity-60 flex flex-col justify-center items-center logoContainer ${className}`}>
        <img src={src} alt={alt} className={imgClassName} />
    </div>
}