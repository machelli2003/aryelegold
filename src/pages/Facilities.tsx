import { Navigate } from "react-router-dom";
/** The facilities list now lives on the Experience page. Old links still work. */
export default function Facilities() { return <Navigate to="/experience" replace />; }
