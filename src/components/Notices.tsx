import { notices, type Notice } from "@/content/school";
import { formatDate } from "@/lib/format";
import { Icon } from "./Icon";
import { Section, SectionHeading } from "./Section";

function NoticePanel({
  title,
  items,
  headClass,
}: {
  title: string;
  items: Notice[];
  headClass: string;
}) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-white">
      <h3
        className={`flex items-center gap-3 px-6 py-4.5 font-sans text-[19px] leading-[1.3] ${headClass}`}
      >
        <Icon name="horn" />
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="px-6 py-4 text-muted">No notices at this time.</p>
      ) : (
        <ul className="divide-y divide-line">
          {items.map((notice) => (
            <li
              key={notice.date + notice.title}
              className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 px-6 py-4"
            >
              <b className="leading-[1.4] font-semibold">{notice.title}</b>
              <time
                dateTime={notice.date}
                className="rounded-full bg-butter px-3 py-0.75 text-sm font-semibold whitespace-nowrap text-bronze"
              >
                {formatDate(notice.date)}
              </time>
              <p className="col-span-2 text-[15px] leading-normal text-muted">
                {notice.text}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Notices() {
  return (
    <Section id="notices">
      <SectionHeading label="Stay informed" title="Latest school notices" />
      <div className="grid items-start gap-7 md:grid-cols-2">
        <NoticePanel
          title="School notices"
          items={notices.filter(({ kind }) => kind !== "Events")}
          headClass="bg-sun"
        />
        <NoticePanel
          title="Events"
          items={notices.filter(({ kind }) => kind === "Events")}
          headClass="bg-royal text-white"
        />
      </div>
    </Section>
  );
}
