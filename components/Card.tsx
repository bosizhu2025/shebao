import Link from 'next/link';

interface CardProps {
  title: string;
  description: string;
  href: string;
  buttonText: string;
}

export default function Card({ title, description, href, buttonText }: CardProps) {
  return (
    <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">{title}</h2>
      <p className="mb-5 font-normal text-gray-700">{description}</p>
      <Link
        href={href}
        className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300"
      >
        {buttonText}
        <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
        </svg>
      </Link>
    </div>
  );
}