import Link from 'next/link';

interface Props {
  title: string;
  subTitle?: string;
  label?: string;
  icon?: React.ReactNode;
  href?: string;
}

export const SimpleWidget = ({ title, subTitle, label, icon, href }: Props) => {
  return (
    <div className="bg-white shadow-xl rounded-2xl border border-gray-50 w-2xs p-3">
      <div className="flex flex-col">
        {label && <h2 className="text-lg font-bold text-gray-600 text-center">{label}</h2>}

        <div className="my-3">
          <div className="flex flex-row items-center justify-center gap-1">
            {icon}

            <div id="temp" className="text-center">
              <h4 className="text-4xl">{title}</h4>
              {subTitle && <p className="text-sm text-gray-500">{subTitle}</p>}
            </div>
          </div>
        </div>

        {href && (
          <div className="place-items-end text-center border-t-2 border-gray-100 mt-2 pt-2 w-full">
            <Link href={href} className="text-blue-500 text-xs font-bold">
              More Info
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
