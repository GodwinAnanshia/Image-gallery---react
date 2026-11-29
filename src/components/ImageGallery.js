
import React from "react";
import ImageCard from "./ImageCard";

function ImageGallery() {

    const images = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
            title: "Nature",
            description: "Beautiful green nature and mountains."
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
            title: "Ocean",
            description: "Beautiful blue ocean and waves."
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500",
            title: "Mountains",
            description: "Amazing mountain landscape."
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
            title: "Sunrise",
            description: "Beautiful sunrise view."
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500",
            title: "Lake",
            description: "Beautiful lake surrounded by mountains."
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=500",
            title: "Wildlife",
            description: "Amazing wildlife in nature."
        },
        {
            id: 7,
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500",
            title: "Forest",
            description: "Beautiful green forest."
        },
        {
            id: 8,
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500",
            title: "Beach",
            description: "Beautiful tropical beach."
        }
    ];

    return (
        <>
            <h1 className="gallery-title">My Image Gallery</h1>

            <div className="gallery-container">

                {images.map((item) => (
                    <ImageCard
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                    />
                ))}

            </div>
        </>
    );
}

export default ImageGallery;
