import { nanoid } from "nanoid";

export const addItem = () => {
  return {
    type: "item/addItem",
    payload: {
        id: nanoid(),
        list: []
    },
  };
};

export const deleteItem = (itemId) => {
    return{
        type: 'item/deleteItem',
        payload: {
            id: itemId,
        }
    }
}
