import React from 'react';
import { Button } from 'primereact/button';
import styled from "styled-components";

const Reactions = ({ onReact }) => {
    const reactions = [
        { name: 'Like', icon: 'pi pi-thumbs-up' },
        { name: 'Love', icon: 'pi pi-heart' },
        { name: 'Haha', icon: 'pi pi-smile' },
        { name: 'Wow', icon: 'pi pi-star' },
        { name: 'Sad', icon: 'pi pi-frown' },
        { name: 'Angry', icon: 'pi pi-times' },
    ];

    return (
        <ReactionsMenu>
            {reactions.map((reaction, index) => (
                <Button
                    key={index}
                    icon={reaction.icon}
                    className="p-button-rounded p-button-text p-mr-1"
                    tooltip={reaction.name}
                    onClick={() => onReact(reaction.name)}
                />
            ))}
        </ReactionsMenu>
    );
};




const ReactionsMenu = styled.div`
  border-radius: 5px;
  padding: 0.5rem;
  background-color: #fff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
  display: flex;
  justify-content: space-around;
`;

export default Reactions;
