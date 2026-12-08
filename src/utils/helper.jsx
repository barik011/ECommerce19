export const showPrice=(price)=>price.toFixed(2);

export const shortDescription=(description)=>description.slice(0,90)

export const imagePath = import.meta.env.VITE_IMAGE_URL;

export const productImage = (name)=>`${imagePath}/${name}`;