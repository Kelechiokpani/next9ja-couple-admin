import React, { ReactNode } from "react";
import { Skeleton } from "primereact/skeleton";
import styled from "styled-components";
import theme from "./helpers/theme";
interface SkeletonsProps {
  children: ReactNode;
}
const Skeletons = () => {
  return (
    <Container>
    
      <Skeleton height="80px" width="100%" className="mb-4"></Skeleton>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          justifyContent: "center",
          gap: "2rem",
        }}
      >
        <Aside>
          <Skeleton
            width="90%"
            height="1.5rem"
            className="mb-2 mt-16 ml-2"
          ></Skeleton>
          <Skeleton
            width="70%"
            height="1.5rem"
            className="mb-2 ml-2"
          ></Skeleton>
          <Skeleton
            width="100%"
            height=".5rem"
            className="mb-4 ml-2"
          ></Skeleton>
          <Skeleton width="78%" height=".3rem" className="mb-2 ml-2"></Skeleton>
          <Skeleton width="78%" height=".3rem" className="mb-2 ml-2"></Skeleton>
          <Skeleton
            width="70%"
            height="1.5rem"
            className="mb-2 ml-2"
          ></Skeleton>
          <Skeleton
            width="100%"
            height=".5rem"
            className="mb-4 ml-2"
          ></Skeleton>
          <Skeleton
            width="90%"
            height="1.5rem"
            className="mb-2 ml-2"
          ></Skeleton>
          <Skeleton
            width="100%"
            height=".5rem"
            className="mb-4 ml-2"
          ></Skeleton>
          <Skeleton
            width="90%"
            height="1.5rem"
            className="mb-2 ml-2"
          ></Skeleton>
          <Skeleton
            width="70%"
            height="1.5rem"
            className="mb-2 ml-2"
          ></Skeleton>
          <Skeleton width="78%" height=".3rem" className="mb-2 ml-2"></Skeleton>
          <div className="flex mb-3">
            <Skeleton shape="circle" size="3rem" className="mr-2"></Skeleton>
            <div>
              <Skeleton width="6rem" className="mb-2"></Skeleton>
              <Skeleton width="2rem" className="mb-2"></Skeleton>
              <Skeleton height=".5rem"></Skeleton>
            </div>
          </div>
          <Skeleton
            width="100%"
            height=".5rem"
            className="mb-4 ml-2"
          ></Skeleton>
          <Skeleton width="78%" height=".3rem" className="mb-2 ml-2"></Skeleton>
          <Skeleton width="78%" height=".3rem" className="mb-2 ml-2"></Skeleton>
        </Aside>
        <MainContainer>
          {Array.from({ length: 4 }).map((_, index) => (
            <ItemContainer key={index}>
              <div className="border-round border-1  surface-border p-4 surface-card">
                <div className="flex mb-3">
                  <Skeleton
                    shape="circle"
                    size="3rem"
                    className="mr-2"
                  ></Skeleton>
                  <div>
                    <Skeleton width="6rem" className="mb-2"></Skeleton>
                    <Skeleton width="2rem" className="mb-2"></Skeleton>
                    <Skeleton height=".5rem"></Skeleton>
                  </div>
                </div>
                <Skeleton width="100%" height="80px"></Skeleton>
                <div
                  className="mt-3"
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <Skeleton width="4rem" height="2rem"></Skeleton>
                  <Skeleton width="4rem" height="2rem"></Skeleton>
                </div>
              </div>
            </ItemContainer>
          ))}
        </MainContainer>
      </div>
    </Container>
  );
};
const Container = styled.div`
  display: grid;
  grid-template-rows: max-content 1fr;
  gap: 2rem;
  min-height: 100vh;
  min-width: 100%;
  background-color: ${theme.white};
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
`;
const ItemContainer = styled.div`
  width: 100%;
  max-width: 400px;
  @media (max-width: 931px) {
    max-width: 100%;
  }
`;
const MainContainer = styled.div`
  width: 1000px;
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr 1fr;
  justify-content: center;
  align-items: start;
  max-height: calc(100vh - 100px);
  @media (max-width: 931px) {
    width: 100%;

    grid-template-columns: 1fr;
  }
`;
const Aside = styled.div`
  background-color: #fff;
  width: 18rem;
  padding: 1rem;
  margin-top: -0.4rem;

  @media (max-width: 1300px) {
    display: none;
  }
`;
export default Skeletons;
