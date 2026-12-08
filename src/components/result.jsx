import '../componentsCSS/result.css';

function Result({display, result}) {
    return (
        <div className="result-card" role="status" aria-live="polite">
            <span className="result-label">Your {display}</span>
            <span className="result-value">{result.toFixed(2)}</span>
        </div>
    );
}

export default Result;
