import {JAVA_RESULTS} from "../data"
import { PYTHON_RESULTS } from "../data";
import { HTML_RESULTS } from "../data";
import { ENGLISH_RESULTS } from "../data";


export default function Statistics(props) {
    return (
    <>
        <tbody>
            <tr>
                <th>Average {...props.course.map(x => x.score)}</th>
                <th>Min {Math.min(...props.course.map(x => x.score))}</th>
                <th>Max {Math.max(...props.course.map(x => x.score))}</th>
            </tr>
        </tbody>
    </>
);
}