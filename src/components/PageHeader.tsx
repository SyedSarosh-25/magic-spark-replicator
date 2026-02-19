interface PageHeaderProps {
  label: string;
  title: string;
  description: string;
}

const PageHeader = ({ label, title, description }: PageHeaderProps) => {
  return (
    <div className="page-header">
      <div className="container-custom relative z-10">
        <p className="section-label">{label}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{description}</p>
      </div>
    </div>
  );
};

export default PageHeader;
