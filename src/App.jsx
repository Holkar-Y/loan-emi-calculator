import LoanForm from './components/LoanForm';
import EMIResult from './components/EMIResult';
import { useState } from 'react';

const App = () => {
    const[amount,setAmount]=useState('');
    const[rate,setRate]=useState('');
    const[tenure,setTenure]=useState('');
    const [result,setResult]=useState(null);

    const calculateEMI=(amount,rate,tenure)=>{
      const months=Number(tenure)*12;
      const monthlyRate=Number(rate)/12/100;
      let emi=0;

      if(Number(rate)===0){
        emi= amount/months;
      }else{
        emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
      }

      const totalPayment= emi * months;
      const totalInterest= totalPayment - amount;
      return { emi, totalInterest, totalPayment };
    }

    const handleCalculate=()=>{
      setResult(null);
      if(amount <= 0 || rate < 0 || tenure <= 0) return;
      const calculatedResult=calculateEMI(amount,rate,tenure);
      setResult(calculatedResult);
    };

  return (
    <div className='min-h-screen bg-background flex flex-col gap-10 p-10'>
      <div className=" flex flex-col items-center justify-center">

        <h1 className="font-bold text-3xl text-heading">Loan EMI Calculator</h1>

        <p className='text-muted'>Calculate your monthly loan payments with ease.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-8 max-w-5xl mx-auto w-full">
        <LoanForm
          amount={amount}
          setAmount={setAmount}
          rate={rate}
          setRate={setRate}
          tenure={tenure}
          setTenure={setTenure}
          handleCalculate={handleCalculate}
        />

        <EMIResult result={result} />
      </div>
    </div>
  )
}

export default App