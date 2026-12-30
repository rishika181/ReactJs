
import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">

      <div className="sidebar-menu">

        <p className="menu-heading">MENU</p>

        <ul>
          <li className="active">
            <span>▦</span>
            Dashboard
          </li>

          <li>
            <span>☑</span>
            All Tasks
          </li>

          <li>
            <span>☀</span>
            Today
          </li>

          <li>
            <span>◷</span>
            Upcoming
          </li>

          <li>
            <span>✓</span>
            Completed
          </li>
        </ul>

        <p className="menu-heading category-heading">
          GENERAL
        </p>

        <ul>
          <li>
            <span>⚙</span>
            Settings
          </li>

          <li>
            <span>ⓘ</span>
            Help
          </li>
        </ul>

      </div>

      <div className="sidebar-bottom">
        <p>Stay focused!</p>
        <small>Small steps lead to big results.</small>
      </div>

    </aside>
  );
};

export default Sidebar;
