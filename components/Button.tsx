import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "inverse";

type ButtonProps = {
  children: string;
  href?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  showIcon?: boolean;
  type?: "button" | "submit";
};

function iconSrc(variant: ButtonVariant, disabled: boolean) {
  if (disabled) return "/assets/icon-arrow-right-disabled.svg";
  if (variant === "primary" || variant === "inverse") return "/assets/icon-arrow-right.svg";
  return "/assets/icon-arrow-right-magenta.svg";
}

export function Button({
  children,
  href,
  variant = "primary",
  disabled = false,
  showIcon = true,
  type = "button",
}: ButtonProps) {
  const className = `button button-${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {showIcon && variant === "inverse" && !disabled ? (
        <>
          <img className="button-icon-default" src="/assets/icon-arrow-right-magenta.svg" width={20} height={20} alt="" />
          <img className="button-icon-hover" src="/assets/icon-arrow-right.svg" width={20} height={20} alt="" />
        </>
      ) : null}
      {showIcon && (variant !== "inverse" || disabled) ? (
        <img src={iconSrc(variant, disabled)} width={20} height={20} alt="" />
      ) : null}
    </>
  );

  if (href && !disabled) {
    return (
      <Link className={className} href={href}>
        {content}
      </Link>
    );
  }

  return (
    <button className={className} type={type} disabled={disabled}>
      {content}
    </button>
  );
}
