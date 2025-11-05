
interface TextDescriptionProps {
  description: string
}

export default function TextDescription({ description }: TextDescriptionProps) {
  return (
    <section className="pt-10">
      <h2 className="text-[#333333] dark:text-white text-2xl font-bold leading-tight tracking-tight pb-3">
        Deskripsi Kegiatan
      </h2>
      <div className="text-[#333333] dark:text-gray-300 text-base font-normal leading-relaxed space-y-4">
        <p>{description}</p>
      </div>
    </section>
  )
}
