import contactModel from "../models/contact.model.js";
import mongoose from "mongoose";

const getContacts = async (req, res) => {
  try {
    // const contacts = await contactModel.find();
    const { page = 1, limit = 5 } = req.query;
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
    };
    const result = await contactModel.paginate({}, options);
    // res.send(result);
    res.render("home", {
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      currentPage: result.page,
      counter: result.pagingCounter,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      contacts: result.docs
    });
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

const getContact = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.render("404", { message: "Invalid Id" });
    }

    const contact = await contactModel.findById(req.params.id);

    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }

    res.render("show-contact", { contact });
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

const addContactPage = (req, res) => {
  res.render("add-contact");
};

const addContact = async (req, res) => {
  try {
    await contactModel.create(req.body);

    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

const updateContactPage = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.render("404", { message: "Invalid Id" });
    }

    const contact = await contactModel.findById(req.params.id);

    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }

    res.render("update-contact", { contact });
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

const updateContact = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.render("404", { message: "Invalid Id" });
    }

    const contact = await contactModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );

    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }

    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

const deleteContact = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.render("404", { message: "Invalid Id" });
    }

    const contact = await contactModel.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }

    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error.message });
  }
};

export {
  getContacts,
  getContact,
  addContactPage,
  addContact,
  updateContactPage,
  updateContact,
  deleteContact,
};
