type StatusBannerProps = {
  title: string;
  body: string;
};

export function StatusBanner({ title, body }: StatusBannerProps) {
  return (
    <div className="status-banner status-banner-danger" role="alert">
      <img src="/assets/status-danger.svg" width={24} height={24} alt="" />
      <div className="status-banner-text">
        <p className="status-banner-title">{title}</p>
        <p className="status-banner-body">{body}</p>
      </div>
    </div>
  );
}
