import React, { useState, useRef, useEffect } from 'react';
import ReactCrop, { centerCrop, makeAspectCrop, Crop, PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import styled from 'styled-components';
import { Button } from 'primereact/button';
import theme from '../../../../../../components/helpers/theme';

function centerAspectCrop(mediaWidth: number, mediaHeight: number, aspect: number) {
    return centerCrop(
        makeAspectCrop(
            {
                unit: '%',
                width: 90,
            },
            aspect,
            mediaWidth,
            mediaHeight,
        ),
        mediaWidth,
        mediaHeight,
    );
}

interface ImageCroppingProps {
    imageFile: File | null;
    setFile: React.Dispatch<React.SetStateAction<File | null>>;
    returnCroppedImg: (blob: Blob, width: number, height: number, selectedType: string) => void;
    setActivateCrop: React.Dispatch<React.SetStateAction<boolean>>;
    setIsImg: React.Dispatch<React.SetStateAction<boolean>>;
    activateCrop: boolean;
    selectedType: string | null;
}

const ImageCropping: React.FunctionComponent<ImageCroppingProps> = ({
                                                                        imageFile,
                                                                        setFile,
                                                                        returnCroppedImg,
                                                                        activateCrop,
                                                                        setActivateCrop,
                                                                        setIsImg,
                                                                        selectedType,
                                                                    }) => {
    const [imgSrc, setImgSrc] = useState<string | null>(null); // State to hold the image URL
    const imgRef = useRef<HTMLImageElement>(null);
    const [crop, setCrop] = useState<Crop | undefined>(undefined);
    const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
    const [scale, setScale] = useState(1);
    const [rotate, setRotate] = useState(0);
    const [aspect, setAspect] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (imageFile) {
            setCrop(undefined); // Reset crop when a new image is selected
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    setImgSrc(reader.result);
                }
            };
            reader.readAsDataURL(imageFile);
        } else {
            setImgSrc(null); // Clear image source when no image file is selected
        }
    }, [imageFile]);

    useEffect(() => {
        // Set aspect ratio based on selected type (landscape, portrait, etc.)
        if (selectedType === 'landscape') {
            setAspect(16 / 10);
        } else if (selectedType === 'portrait') {
            setAspect(8 / 16);
        } else {
            setAspect(undefined);
        }
    }, [selectedType]);

    useEffect(() => {
        // Calculate initial crop when aspect ratio is set and image dimensions are available
        if (aspect && imgRef.current) {
            const { width, height } = imgRef.current;
            setCrop(centerAspectCrop(width, height, aspect));
        }
    }, [aspect, imgRef.current]);

    function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
        // Adjust crop when image is loaded
        if (aspect) {
            const { width, height } = e.currentTarget;
            setCrop(centerAspectCrop(width, height, aspect));
        }
    }

    async function handleReturnCropImg() {
        // Handle cropping and returning the cropped image
        const image = imgRef.current;

        if (!image || !completedCrop) {
            console.error('Image or completedCrop is null');
            return;
        }

        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;

        const offscreen = new OffscreenCanvas(completedCrop.width * scaleX, completedCrop.height * scaleY);
        const ctx = offscreen.getContext('2d');

        if (!ctx) {
            console.error('No 2d context');
            return;
        }

        ctx.drawImage(
            image,
            completedCrop.x * scaleX,
            completedCrop.y * scaleY,
            completedCrop.width * scaleX,
            completedCrop.height * scaleY,
            0,
            0,
            offscreen.width,
            offscreen.height,
        );

        try {
            const blob = await offscreen.convertToBlob({ type:imageFile.type });
            returnCroppedImg(blob, completedCrop.width, completedCrop.height, selectedType);
            setCompletedCrop(undefined);
            setActivateCrop(false);
            setIsImg(false);
        } catch (error) {
            console.error('Error converting canvas to blob:', error);
        }
    }

    const handleClose = () => {
        // Close cropping modal and reset states
        setActivateCrop(false);
        setCompletedCrop(undefined);
        setFile(null);
        setIsImg(false);
    };

    return (
        <Container active={activateCrop}>
            <InnerContainer>
                <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                        className="bg-orange-200 text-orange-600 text-sm w-2rem h-2rem border-circle cursor-pointer"
                        icon="pi pi-times"
                        aria-controls="popup_menu_right"
                        aria-haspopup
                        onClick={handleClose}
                    />
                </div>
                <p className="mb-0" style={{ alignSelf: 'center', textTransform: 'capitalize' }}>
                    Crop Housemate Photo
                </p>
                {!!imgSrc && ( // Render ReactCrop only if imgSrc is not null
                    <ReactCrop
                        crop={crop}
                        onChange={(newCrop) => setCrop(newCrop)}
                        onComplete={(c) => setCompletedCrop(c)}
                        aspect={aspect}
                        keepSelection
                        locked
                    >
                        <img
                            ref={imgRef}
                            alt="Crop me"
                            src={imgSrc}
                            style={{ maxWidth: '100%', maxHeight: '60vh', transform: `scale(${scale}) rotate(${rotate}deg)` }}
                            onLoad={(e) => onImageLoad(e)}
                        />
                    </ReactCrop>
                )}
                {!!completedCrop && ( // Render "Done cropping" button when crop is completed
                    <div
                        style={{
                            width: '100%',
                            display: 'flex',
                            justifyContent: 'center',
                            margin: '1rem 0',
                        }}
                    >
                        <button
                            style={{
                                background: 'inherit',
                                color: theme.white,
                                backgroundColor: theme.secondary,
                                fontWeight: 600,
                                borderRadius: '1rem',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '.8rem 3rem',
                            }}
                            onClick={handleReturnCropImg}
                        >
                            Done cropping
                        </button>
                    </div>
                )}
            </InnerContainer>
        </Container>
    );
};

const InnerContainer = styled.div`
    width: 100%;
    max-width: 500px;
    height: 100%;
    max-height: calc(100vh - 12rem);
    overflow-y: scroll;
    background: #fff;
    border: 2px dotted ${theme.primary};
    padding: 1rem;
    border-radius: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const Container = styled.div<{ active: boolean }>`
    position: fixed;
    top: 3rem;
    z-index: 999999;
    transition: all 0.4s;
    right: ${(props) => (props.active ? 0 : '-100%')};
    width: 100%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.4rem;
`;

export default ImageCropping;
