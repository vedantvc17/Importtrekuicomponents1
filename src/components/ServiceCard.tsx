export interface Service {
  id: string;
  title: string;
  description: string;
}

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="rounded-xl bg-[#fdfaf7] p-5 shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <h3 className="mb-2">{service.title}</h3>
      <p className="text-gray-600 text-sm">{service.description}</p>
    </div>
  );
}
