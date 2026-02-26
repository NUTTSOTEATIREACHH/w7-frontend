import {JAVA_RESULTS} from "../data.js"
import { PYTHON_RESULTS } from "../data.js";
import { HTML_RESULTS } from "../data.js";
import { ENGLISH_RESULTS } from "../data.js";
import Statistics from "./Statistics.jsx"

function Calculate(score) {
    const belowfifty = score < 50 ? "warning" : undefined;
    return (
        <td className={belowfifty}>{score}</td>
    );
}

export default function scores() {
    return (
        <>
            <main className="scores-container">
            <div class="scores">
            <h1>Java Course</h1>

            <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
                {JAVA_RESULTS.map(x => 
                    <tr>
                        <th>{x.firstName}</th>
                        <th>{x.lastName}</th>
                        {Calculate(x.score)}
                    </tr>    
                )}
                <Statistics course={JAVA_RESULTS}/>
            </tbody>
          </table>
        </div>

        <div class="scores">     
            <h1>Python Course</h1>

            <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
                {PYTHON_RESULTS.map(x => 
                    <tr>
                        <th>{x.firstName}</th>
                        <th>{x.lastName}</th>
                        {Calculate(x.score)}
                    </tr>    
                )}
                <Statistics course={PYTHON_RESULTS}/>
            </tbody>
            </table>
        </div>

        <div class="scores">     
            <h1>HTML Course</h1>

            <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
                {HTML_RESULTS.map(x => 
                    <tr>
                        <th>{x.firstName}</th>
                        <th>{x.lastName}</th>
                        {Calculate(x.score)}
                    </tr>    
                )}
                <Statistics course={HTML_RESULTS}/>
            </tbody>
            </table>
        </div>
        
        <div class="scores">     
            <h1>English Course</h1>

            <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
                {ENGLISH_RESULTS.map(x => 
                    <tr>
                        <th>{x.firstName}</th>
                        <th>{x.lastName}</th>
                        {Calculate(x.score)}
                    </tr>    
                )}
                <Statistics course={ENGLISH_RESULTS}/>
            </tbody>
            </table>
        </div>

      </main>
    </>
    );
}