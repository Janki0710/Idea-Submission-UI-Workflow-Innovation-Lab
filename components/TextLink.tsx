type TextLinkProps = {
  children: string;
  href: string;
  tone?: "default" | "inverse";
  disabled?: boolean;
};

export function TextLink({ children, href, tone = "default", disabled = false }: TextLinkProps) {
  const className = tone === "inverse" ? "text-link text-link-inverse" : "text-link";

  if (disabled) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        <span>{children}</span>
        <img src="/assets/icon-arrow-up-right-navy.svg" width={18} height={18} alt="" />
      </span>
    );
  }

  return (
    <a className={className} href={href}>
      <span>{children}</span>
      <img className="text-link-icon-default" src={tone === "inverse" ? "/assets/icon-arrow-up-right.svg" : "/assets/icon-arrow-up-right-navy.svg"} width={18} height={18} alt="" />
      <img className="text-link-icon-hover" src={tone === "inverse" ? "/assets/icon-arrow-up-right.svg" : "/assets/icon-arrow-up-right-magenta.svg"} width={18} height={18} alt="" />
    </a>
  );
}
