// Tells visitors that the blog website has moved to NodePoint
function Banner() {
  return (
    <div role="region" aria-label="Announcement" className="w-full bg-[#2F4858] text-white text-center px-4 py-3 text-sm md:text-base">
      <p>
        The blog website has been upgraded and is now <span className="font-bold">NodePoint</span>.{' '}
        <a href="https://rf-nodepoint.vercel.app/" target="_blank" rel="noopener noreferrer"
          className="font-semibold underline underline-offset-4 whitespace-nowrap hover:text-[#7FE0E0]">
          Visit NodePoint &rarr;
        </a>
      </p>
    </div>
  )
}

export default Banner
