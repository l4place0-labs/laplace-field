import { Spark } from './Mark';

export default function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="page-intro wrap">
      <div className="eyebrow">
        <Spark />
        {kicker}
      </div>
      <h1>
        {title}
        <span>.</span>
      </h1>
      <p>{children}</p>
    </div>
  );
}
