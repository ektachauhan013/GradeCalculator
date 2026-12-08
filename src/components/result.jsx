function Result({display, result}) {
    return (
        <div>
            {display} : {result.toFixed(2)}
        </div>
    );
}

export default Result;