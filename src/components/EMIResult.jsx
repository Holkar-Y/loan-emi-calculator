
const EMIResult = ({ result }) => {
  return (
    <div className="bg-surface p-8 md:p-10 rounded-2xl flex flex-col gap-6 shadow-sm border border-border h-full">

      <div>
        <h2 className="text-primary font-semibold text-2xl">
          Loan Summary
        </h2>
        <p className="text-muted text-sm mt-1">
          Your estimated repayment breakdown
        </p>
      </div>

      {result ? (
        <div className="flex flex-col gap-4">

          {/* Monthly EMI */}
          <div className="bg-primary p-6 rounded-2xl">
            <p className="text-surface/80 text-sm font-medium">
              Monthly EMI
            </p>
            <h2 className="text-white text-3xl font-bold mt-2">
              ₹{result.emi.toLocaleString('en-IN', {
                maximumFractionDigits: 2
              })}
            </h2>
          </div>

          {/* Total Interest */}
          <div className="card">
            <p className="text-muted text-sm">Total Interest</p>
            <h2 className="text-heading text-xl font-semibold mt-2">
              ₹{result.totalInterest.toLocaleString('en-IN', {
                maximumFractionDigits: 2
              })}
            </h2>
          </div>

          {/* Total Payment */}
          <div className="card">
            <p className="text-muted text-sm">Total Payment</p>
            <h2 className="text-heading text-xl font-semibold mt-2">
              ₹{result.totalPayment.toLocaleString('en-IN', {
                maximumFractionDigits: 2
              })}
            </h2>
          </div>

        </div>
      ) : (
        <div className="bg-sage rounded-xl p-8 text-center flex items-center justify-center flex-1">
          <p className="text-muted">
            Enter loan details to calculate EMI
          </p>
        </div>
      )}
    </div>
  );
};

export default EMIResult;
