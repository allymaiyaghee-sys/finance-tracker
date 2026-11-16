export const dynamic = 'force-dynamic';
import FinanceInfo from "./components/FinancdInfo";
import LoanHero from "./components/LoanHero";
import FinanceServices from "./components/FinanceServices";
import FinanceSlider from "./components/FinaceSlider";

export default async function Home() {

  return (
    <>
      <LoanHero />
      <FinanceServices />
      <FinanceInfo />
      <FinanceSlider />
    </>
  );
}
