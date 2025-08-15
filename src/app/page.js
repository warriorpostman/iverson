import styles from "./page.module.css";
import SimpleState from "./components/SimpleState";
import StateWithProps from "./components/StateWithProps";
import StateWithContext from "./components/StateWithContext";
import UserFetcher from "./components/UserFetcher";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Practicing Reacth1</h1>
        <div className={styles.container}>
          <div>
            <p>
              This project demonstrates all the fundamental 
              features of the React framework (State, Props, Context, etc). Each colored block 
              represents a React component, so the visual containment can be read as being analagous
              to the component tree.
            </p>
            TODO
            <ul>
              <li>Context [Simple=switch theme (Context alone will work), complex=complex data objects (use reducer + context)] </li>
              <li>Routing</li>
              <li>...maybe reducers</li>
              <li>useRef</li>
              <li>SyntheticEvents</li>
              <li>useMemo</li>
              <li>Error Boundaries</li>
              <li>useEffect</li>
              <li>useCallback</li>
              <li>Class components - demonstrate lifecycle</li>
            </ul>
          </div>
          <div className="all-states">
            <SimpleState />
            <StateWithProps name="Rustam" age={30} occupation="Software Engineer" />
            <StateWithContext />
            <UserFetcher />
          </div>
        </div>
      </main>
      <footer className={styles.footer}>
      FOOTER
      </footer>
    </div>
  );
}
