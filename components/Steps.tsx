export type Step = {
  number: string;
  title: string;
  body: string;
};

export type ProgressStep = {
  label: string;
  status: "done" | "current" | "next";
};

type StepsProps =
  | { variant?: "default"; steps: Step[] }
  | { variant: "progress"; steps: ProgressStep[]; labelledBy?: string };

export function Steps(props: StepsProps) {
  if (props.variant === "progress") {
    return (
      <ol className="progress-steps" aria-labelledby={props.labelledBy}>
        {props.steps.map((step, index) => (
          <li
            className={`progress-step progress-step-${step.status}`}
            key={step.label}
            aria-current={step.status === "current" ? "step" : undefined}
          >
            <img src={`/assets/progress-marker-${step.status}.svg`} width={24} height={24} alt="" />
            <span className="progress-step-label">{step.label}</span>
            {index < props.steps.length - 1 ? <span className="progress-step-connector" aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="steps">
      {props.steps.map((step) => (
        <li className="step" key={step.number}>
          <p className="step-number">{step.number}</p>
          <h3 className="step-title">{step.title}</h3>
          <p className="step-body">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
