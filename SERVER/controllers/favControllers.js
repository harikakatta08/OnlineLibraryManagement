import Favorite from "../models/fav_model.js";
import express from "express";

export const addfav=async(req,res)=>{
const { userId, bookId } = req.body;

  try {
    const exists = await Favorite.findOne({ userId, bookId });
    if (exists) return res.status(400).json({ message: "Already in favorites" });

    const fav = new Favorite({ userId, bookId });
    await fav.save(); 
    res.status(201).json({ message: "Book added to favorites" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const removefav=async(req,res)=>{
 const { userId, bookId } = req.body;

  try {
    await Favorite.findOneAndDelete({ userId, bookId });
    res.status(200).json({ message: "Removed from favorites" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }

};

export const allfav= async(req,res)=>{
  const { userId } = req.params;
  try {
    const favs = await Favorite.find({ userId }).populate("bookId");
    const books = favs.map(f => f.bookId);

    // console.log('Backend sending favorite books:', books);

    res.status(200).json(books);
  } catch (err) {
    console.error('Error in allfav controller:', err);
    res.status(500).json({ error: err.message });
  }
};
