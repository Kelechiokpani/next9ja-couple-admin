import {classNames} from "primereact/utils";
import {useRouter} from "next/router";
import {Wrapper} from "../../Games/Games";
import GamesQuestions from "../Questions";
import QuestionForm from "../AddQuestions";
import PublishedQuestions from "../PublishedQuestions"
import React from "react";



export const ServiceTab = ({icon, label, active, onClick}: any) => (
    <a className={classNames('flex align-items-center cursor-pointer px-3 py-2 mt-3  border-round hover:orange-100 transition-duration-150 transition-colors', {'bg-purple-800': active})}
       onClick={onClick}>
        <span className={classNames('font-medium  md:block px-4', {'text-100': active, 'text-700': !active})}>
      {label}
    </span>
    </a>
);


export const Tabs = ({activeTab, setActiveTab}: any) => (
    <ul className="capitalize list-none m-0 p-0 flex flex-row justify-content-between lg:justify-content-start lg:mb-0">


        <li><ServiceTab icon="user" label="Add Question" active={activeTab === 0}
                        onClick={() => setActiveTab(0)}/></li>

        <li><ServiceTab icon="lock" label="Questions" active={activeTab === 1}
                        onClick={() => setActiveTab(1)}/>
        </li>


        <li><ServiceTab icon="upload" label="Published Question" active={activeTab === 2}
                        onClick={() => setActiveTab(2)}/></li>

    </ul>
);


export const TabContent = ({activeTab}: any) => {
    const router = useRouter();

    const {houseMateId, seasonId} = router.query


    switch (activeTab) {
        case 0:
            return (
                <Wrapper>
                    <QuestionForm/>
                </Wrapper>
            )
        case 1:
            return (
                <Wrapper>
                    <GamesQuestions/>
                </Wrapper>
            )
        case 2:
            return (
                <Wrapper>
                    <PublishedQuestions/>
                </Wrapper>
            )

        default:
            return null;
    }
};