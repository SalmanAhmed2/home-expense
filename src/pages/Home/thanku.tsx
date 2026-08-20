import thankuIcon from "/thankyou.svg";
import BankLogo from "/summit-logo.png";
function ThankYou() {
  return (
    <div className="w-full flex flex-col items-center text-center">
      <img src={BankLogo} height={70} width={300} />
      <div className="flex justify-between lg:items-start md:items-center sm:items-center xs:items-center  xxs:items-center lg:flex-row md:flex-col sm:flex-col xs:flex-col xxs:flex-col">
        <h1 className="my-4 text-2xl font-bold lg:text-left md:text-center sm:text-center xs:text-center xxs:text-center">
          THANK YOU! <br /> For your feedback, we will get back to you shortly.
        </h1>
        <img src={thankuIcon} width={300} />
      </div>
    </div>
  );
}

export default ThankYou;
