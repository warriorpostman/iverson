import styles from "./page.module.css";
import SimpleState from "./components/SimpleState";
import StateWithProps from "./components/StateWithProps";
import StateWithContext from "./components/StateWithContext";
import UserFetcher from "./components/UserFetcher";
import UseRefComponent from "./components/UseRefComponent";
import SiteSummary from "./components/SiteSummary";
import MemoizedComponent from "./components/MemoizedComponent";
import MemoParent from "./components/MemoParent";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>React Practice</h1>
        <div className={styles.container}>
          <SiteSummary />
          <div className="all-states">
            <SimpleState />
            <StateWithProps name="Rustam" age={30} occupation="Software Engineer" />
            <StateWithContext />
            <UserFetcher />
            <UseRefComponent />
            {/* <MemoParent /> */}
            {/* <MemoizedComponent num1={91} num2={98} /> */}
          </div>
        </div>
      </main>
      <footer className={styles.footer}>
      FOOTER
      </footer>
    </div>
  );
}
