
import React, { useState } from "react";
import moment from "moment";
import Popup from "reactjs-popup";
import {
  Calendar,
  momentLocalizer
} from "react-big-calendar";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "reactjs-popup/dist/index.css";
import "../styles/App.css";

const localizer = momentLocalizer(moment);

function App() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("All");

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

   const isPast = (event) => {
    return moment(event.start).isBefore(moment(), "day");
   };

      const filteredEvents = events.filter((event) => {
    if (filter === "Past") return isPast(event);
    if (filter === "Upcoming") return !isPast(event);
    return true;
  });

   const handleSelectSlot = ({ start }) => {
    setSelectedDate(start);
    setTitle("");
    setLocation("");
    setCreateOpen(true);
  };
  const handleAddEvent = () => {
    if (!title.trim() || !location.trim()) return;

    const newEvent = {
      id: Date.now(),
      title: title.trim(),
      location: location.trim(),
      start: selectedDate,
      end: moment(selectedDate).add(1, "hour").toDate()
    };

    setEvents((prev) => [...prev, newEvent]);
    setCreateOpen(false);
    setTitle("");
    setLocation("");
  };
  
   const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setTitle(event.title);
    setLocation(event.location);
    setEditOpen(true);
  };
 const handleEditEvent = () => {
    if (!title.trim() || !location.trim()) return;

    setEvents((prev) =>
      prev.map((event) =>
        event.id === selectedEvent.id
          ? {
              ...event,
              title: title.trim(),
              location: location.trim()
            }
          : event
      )
    );

    setEditOpen(false);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = () => {
    setEvents((prev) =>
      prev.filter((event) => event.id !== selectedEvent.id)
    );

    setEditOpen(false);
    setSelectedEvent(null);
  };

   const eventStyleGetter = (event) => {
    const backgroundColor = isPast(event)
      ? "rgb(222, 105, 135)"
      : "rgb(140, 189, 76)";

    return {
      style: {
        backgroundColor,
        borderRadius: "5px",
        color: "white",
        border: "none",
        padding: "3px"
      }
    };
  };
    return (
    <div className="app">

      <h1>Event Tracker Calendar</h1>

      {/* Filters */}
      <div className="filter-container">
        {["All", "Past", "Upcoming"].map((item) => (
          <button
            key={item}
            className="btn"
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Create Event Button */}
      <button
        className="btn create-btn"
        onClick={() => {
          setSelectedDate(new Date());
          setTitle("");
          setLocation("");
          setCreateOpen(true);
        }}
      >
        Create Event
      </button>

      {/* Calendar */}
      <div className="calendar-container">
        <Calendar
          localizer={localizer}
          events={filteredEvents}
          startAccessor="start"
          endAccessor="end"
          titleAccessor="title"
          selectable
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
          eventPropGetter={eventStyleGetter}
          style={{ height: 550 }}
        />
      </div>

      {/* Create Event Popup */}
      <Popup
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        modal
        closeOnDocumentClick
      >
        <div className="mm-popup__box">
          <h2>Create Event</h2>

          <input
            type="text"
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Event Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <div className="mm-popup__box__footer">
            <div className="mm-popup__box__footer__right-space">
              <button
                className="mm-popup__btn"
                onClick={handleAddEvent}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </Popup>

      {/* Edit / Delete Event Popup */}
      <Popup
        open={editOpen}
        onClose={() => setEditOpen(false)}
        modal
        closeOnDocumentClick
      >
        <div className="mm-popup__box">
          <h2>Edit Event</h2>

          <input
            type="text"
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Event Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <div className="mm-popup__box__footer">
            <button
              className="mm-popup__btn--info"
              onClick={handleEditEvent}
            >
              Save
            </button>

            <button
              className="mm-popup__btn--danger"
              onClick={handleDeleteEvent}
            >
              Delete
            </button>
          </div>
        </div>
      </Popup>
      </div>
    );
  }



export default App;
