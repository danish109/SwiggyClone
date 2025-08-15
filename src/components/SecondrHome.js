import RestHeader from "./RestHeader";
import { Outlet } from "react-router";

export default function SecondryHome(){
    return(
        <>
        <RestHeader></RestHeader>
        <Outlet></Outlet>
        </>
    )

}