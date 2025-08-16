import React from 'react';
import './SiteSummary.css'; 

const SiteSummary = () => {
    return (
      <div className="site-summary">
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
            <li>DONE - useRef</li>
            <li>SyntheticEvents</li>
            <li>useMemo</li>
            <li>Error Boundaries</li>
            <li>DONE - useEffect</li>
            <li>useCallback</li>
            <li>MEHH - Class components - demonstrate lifecycle</li>
        </ul>
      </div>
    );
};

export default SiteSummary;
