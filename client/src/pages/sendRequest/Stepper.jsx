export default function Stepper({ steps, currentIndex, maxReachedIndex, onStepClick }) {
  return (
    <div className="stepper">
      {steps.map((step, index) => {
        const isActive = index === currentIndex;
        const isDone = index < currentIndex;
        const clickable = index <= maxReachedIndex && index !== currentIndex;

        return (
          <div key={step.key} style={{ display: 'flex', alignItems: 'center', flex: index === steps.length - 1 ? '0 0 auto' : 1 }}>
            <div className={`stepper-step ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}>
              <button
                type="button"
                className="stepper-circle"
                disabled={!clickable}
                onClick={() => clickable && onStepClick(index)}
                aria-current={isActive ? 'step' : undefined}
              >
                {isDone && !isActive ? '✓' : index + 1}
              </button>
              <span className="stepper-label">{step.label}</span>
            </div>
            {index !== steps.length - 1 && <div className="stepper-line" />}
          </div>
        );
      })}
    </div>
  );
}
