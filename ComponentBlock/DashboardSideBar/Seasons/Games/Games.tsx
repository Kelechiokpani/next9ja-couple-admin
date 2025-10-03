import {useRouter} from "next/router";
import QuestionForm from "./AddQuestions";
import styled from "styled-components";
import {useState} from "react";


const SeasonGames = ()=> {
    const router = useRouter();
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const {seasonId} = router.query



    const Back = ()=>{
        router.push(`/dashboard/season/${seasonId}/housemates`);
    }

    return (
        <div>
            <p className="font-bold cursor-pointer" onClick={Back}>
                <i
                    className="pi pi-arrow-circle-left font-bold "
                    style={{fontSize: '1rem'}}></i>
                <span className="font-bold ml-1 capitalize">Back</span>
            </p>

            {/*<Wrapper>*/}
                <QuestionForm/>
            {/*</Wrapper>*/}

        </div>
    )
}



export const Wrapper = styled.div`
background-image: url('/layout/images/next2.png');
background-size: cover;
background-position: center;
background-repeat: no-repeat;
`
export default SeasonGames