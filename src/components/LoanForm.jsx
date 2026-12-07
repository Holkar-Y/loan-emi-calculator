const LoanForm = ({amount, setAmount, rate, setRate, tenure, setTenure, handleCalculate}) => {

    const handleSubmit=(e)=>{
        e.preventDefault();
        handleCalculate();
    }
  return (
    <div className='bg-surface p-10 rounded-2xl h-full'>

      <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
        <h1 className="text-primary font-semibold text-2xl">Loan Details</h1>

        <div className="card">
        <label htmlFor="amount" className="text-muted">Loan Amount</label>
        <input 
            type="number" 
            value={amount} 
            id='amount' 
            required
            min='1'
            name='amount'
            placeholder='Eg: 20,000' 
            onChange={(e)=>setAmount(e.target.value)}
            className="input"
        />
        </div>
        
        <div className="card">
        <label htmlFor="rate" className="text-muted">Rate of Interest</label>
        <input 
            type="number" 
            value={rate} 
            id='rate' 
            required
            min='0'
            step='any'
            name='rate'
            placeholder='Eg: 10%' 
            onChange={(e)=>setRate(e.target.value)}
            className="input"
        />
        </div>
        
        <div className="card">
        <label htmlFor="tenure" className="text-muted">Loan Tenure/ Duration</label>
        <input 
            type="number" 
            value={tenure} 
            id='tenure' 
            required
            min='1'
            name='tenure'
            placeholder='Eg: 3 years' 
            onChange={(e)=>setTenure(e.target.value)}
            className="input"
        />
        </div>

        <button type='submit' className='bg-primary p-3 text-surface text-xl rounded-xl hover:bg-primary-hover transition-colors duration-200'>Calculate EMI</button>
      </form>
    </div>
  )
}

export default LoanForm
