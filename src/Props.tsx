import { useEffect } from "react";

interface PropsInterface {
    name: string;
    email: string;
    id: number;
}

export const Props = ({ name, email, id }: PropsInterface) => {
    useEffect(()=>{
        console.log("Props component mounted");
        name && console.log(`Name: ${name}`);
        email && console.log(`Email: ${email}`);
        id && console.log(`ID: ${id}`);
    },[])
    return (
        <div>
            <p>Name: {name}</p>
            <p>Email: {email}</p>
            <p>ID: {id}</p>
        </div>
    );
};