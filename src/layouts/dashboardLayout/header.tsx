import styles from "./styles.module.scss";
// import avatar from "../../assets/user.png";
import { ReactComponent as Bell } from "../../assets/menu.svg";
import { ReactComponent as Menu } from "../../assets/menu.svg";
import { ReactComponent as Avatar } from "../../assets/avatar.svg";
import { ReactComponent as SearchIcon } from "../../assets/Search (1).svg";
import { Input } from "antd";
// import { ReactComponent as ArrowDown } from "../../assets/arrow.svg";
import { ReactComponent as Logout } from "../../assets/Logout (1).svg";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import CustomDropdown from "../../custom/dropdown/dropdown";
import Button from "../../custom/button/button";
// import { logout } from "../utils/logout";
import HeaderSearch from "ant-design-pro/lib/HeaderSearch";

const Header = ({ handleOpenSidebar }: { handleOpenSidebar: () => void }) => {
  const navigate = useNavigate();
  // const user = useAtomValue(userData);
  // const [profile, setProfile] = useAtom(studentProfile);
  const location = useLocation();

  const { Search } = Input;

  return (
    <header className={styles.header}>
      <section className={styles.headerMenuGroup}>
        <button onClick={handleOpenSidebar} className={styles.menuBtn}>
          <Menu />
        </button>
        {/* <h1 className={styles.title}>Teach Me Portal</h1> */}
      </section>
      <section className={styles.headerGroup}>
        {/* <HeaderSearch
          className={styles.headerSearch}
          placeholder="Search..."
          prefix={<SearchIcon className={styles.searchIcon} />}
          onSearch={(value) => {
            console.log('input', value);
            // Implement search functionality here
          }}
          onPressEnter={(value) => {
            console.log('enter', value);
            // Implement enter key functionality here
          }}
        /> */}

        {/* <SearchIcon className={styles.searchIcon} />
          <HeaderSearch
            className={styles.headerSearch}
            placeholder="Search..."
            onSearch={(value) => {
              console.log('input', value);
              // Implement search functionality here
            }}
            onPressEnter={(value) => {
              console.log('enter', value);
              // Implement enter key functionality here
            }}
          /> */}

        {/* <Search
          className={styles.headerSearch}
          placeholder="Search..."
          onSearch={(value) => {
            console.log('input', value);
            // Implement search functionality here
          }}
          // enterButton={<SearchOutlined />}
        /> */}

        {/* <div className={styles.searchContainer}>
          <SearchIcon className={styles.searchIcon} />
          <HeaderSearch
            className={styles.headerSearch}
            placeholder="Search..."
            onSearch={(value) => {
              console.log("input", value);
              // Implement search functionality here
            }}
            onPressEnter={(value) => {
              console.log("enter", value);
              // Implement enter key functionality here
            }}
          />
        </div> */}
        <div className={styles.searchContainer}>
          <HeaderSearch
            className={styles.headerSearch}
            placeholder="Type here..."
            onSearch={(value) => {
              console.log('input', value);
              // Implement search functionality here
            }}
            onPressEnter={(value) => {
              console.log('enter', value);
              // Implement enter key functionality here
            }}
          />
          <SearchIcon className={styles.searchIcon} />
        </div>
        <CustomDropdown
          dropdownButton={
            <button className={styles.notifications}>
              <Avatar />
              {/* {parseInt(notificationsAlert) > 0 ? (
                <span className={styles.notifyCount}>{notificationsAlert}</span>
              ) : null} */}
            </button>
          }
          dropdownContent={
            <div>
              {/* {isLoading ? (
                <Spin />
              ) : isError ? (
                <div>{(error as AxiosError)?.message}</div>
              ) : (
                <>
                  <h2>Notifications</h2>
                  <hr className={styles.divider} />
                  {sortedNotifications?.slice(0, 3)?.map((item) => (
                    <section className={styles.alerts} key={item.ActivityId}>
                      <button className={styles.notifications}>
                        <Bell className={styles.smallBell} />
                        {item.IsActive ? (
                          <span className={styles.notifyCount}></span>
                        ) : (
                          ""
                        )}
                      </button>
                      <div className={styles.alertContent}>
                        <b>{item.ActivityDescription}</b>
                        <label className={styles.alertDetails}>
                          <span>{timeAgo(item.CreatedDate)}</span>
                         
                        </label>
                      </div>
                    </section>
                  ))}
                  {sortedNotifications?.length > 0 ? (
                    <div className={styles.alertActions}>
                      <NavLink to="/notifications">
                        View all notifications
                      </NavLink>
                   
                    </div>
                  ) : (
                    <Empty
                      description="No notifications"
                      image={Empty.PRESENTED_IMAGE_SIMPLE}
                    />
                  )}
                </>
              )} */}
            </div>
          }
          placement="bottomLeft"
        />
        <CustomDropdown
          dropdownButton={
            // <button className={styles.account}>
            //   {/* <img src={ avatar} alt="woman" /> */}
            //   <Avatar />
            //   {/* <ArrowDown /> */}
            // </button>
            <Bell />
          }
          dropdownContent={
            <div>
              <hr className={styles.divider} />
              {/* <Button
                className={styles.transparentButton}
                text="Logout"
                iconBefore={<Logout />}
                // onClick={logout}
              /> */}
            </div>
          }
        />
      </section>
    </header>
  );
};

export default Header;
