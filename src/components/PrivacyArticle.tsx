import { useId } from 'react'
import type { PrivacyNotice, PrivacySection } from '@constants/privacyNotice'

export function PrivacyArticle({ notice }: { notice: PrivacyNotice }) {
  const titleId = useId()

  return (
    <article id={notice.id} lang={notice.language} aria-labelledby={titleId} className="flex flex-col gap-6">
      <header>
        <h2 id={titleId} className="text-xl font-semibold text-gray-900">
          {notice.title}
        </h2>
        <p className="text-sm text-gray-600">{notice.updatedAt}</p>
      </header>
      {notice.sections.map(section => (
        <NoticeSection key={section.heading} section={section} />
      ))}
    </article>
  )
}

function NoticeSection({ section }: { section: PrivacySection }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="font-semibold text-gray-900">{section.heading}</h3>
      {section.paragraphs.map(paragraph => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.items && (
        <ul className="list-disc pl-5">
          {section.items.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {section.links?.map(link => (
        <a key={link.href} href={link.href} className="w-fit underline break-all">
          {link.label}
        </a>
      ))}
    </section>
  )
}
