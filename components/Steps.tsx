export type Step = {
  number: string;
  title: string;
  body: string;
};

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="steps">
      {steps.map((step) => (
        <li className="step" key={step.number}>
          <p className="step-number">{step.number}</p>
          <h3 className="step-title">{step.title}</h3>
          <p className="step-body">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
