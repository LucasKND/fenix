import './DashboardMockup.css';

const DashboardMockup = () => {
  return (
    <div className="dashboard-container">
      {/* Sidebar Left */}
      <aside className="dash-sidebar">
        <div className="dash-profile">
          <div className="avatar">F</div>
          <span>Fênix Admin</span>
        </div>
        
        <div className="dash-nav-section">
          <div className="dash-nav-title">Favorites</div>
          <div className="dash-nav-item">Overview</div>
          <div className="dash-nav-item">Projects</div>
        </div>
        
        <div className="dash-nav-section">
          <div className="dash-nav-title">Dashboards</div>
          <div className="dash-nav-item active">Default</div>
          <div className="dash-nav-item">eCommerce</div>
          <div className="dash-nav-item">Projects</div>
          <div className="dash-nav-item">Online Courses</div>
        </div>

        <div className="dash-nav-section">
          <div className="dash-nav-title">Pages</div>
          <div className="dash-nav-item">User Profile</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dash-main">
        <header className="dash-header">
          <div className="dash-breadcrumbs">
            Dashboards <span className="separator">/</span> <span className="current">Default</span>
          </div>
          <div className="dash-search-bar">
            <span className="search-icon">🔍</span> Search
          </div>
        </header>

        <div className="dash-content">
          <div className="dash-dropdown">Today <span>v</span></div>
          
          <div className="dash-stats-row">
            <div className="dash-stat-card">
              <div className="stat-title">Views</div>
              <div className="stat-value">721K</div>
              <div className="stat-trend">+11.02%</div>
            </div>
            <div className="dash-stat-card">
              <div className="stat-title">Visits</div>
              <div className="stat-value">367K</div>
              <div className="stat-trend negative">-0.03%</div>
            </div>
            <div className="dash-stat-card">
              <div className="stat-title">New Users</div>
              <div className="stat-value">1,156</div>
              <div className="stat-trend">+15.03%</div>
            </div>
            <div className="dash-stat-card">
              <div className="stat-title">Active Users</div>
              <div className="stat-value">239K</div>
              <div className="stat-trend">+6.08%</div>
            </div>
          </div>

          <div className="dash-charts-row">
            <div className="dash-chart-main">
              <div className="chart-header">
                <span className="active">Total Users</span>
                <span>Total Projects</span>
                <span>Operating Status</span>
              </div>
              <div className="chart-body">
                <svg viewBox="0 0 100 40" className="chart-svg" preserveAspectRatio="none">
                  <path d="M0,30 Q25,10 50,25 T100,20" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                  <path d="M0,20 Q30,40 50,20 T100,5" fill="none" stroke="#fff" strokeWidth="1.5"/>
                  <circle cx="50" cy="20" r="1.5" fill="#fff" />
                </svg>
              </div>
            </div>
            
            <div className="dash-traffic">
              <div className="traffic-title">Traffic by Website</div>
              <div className="traffic-list">
                <div className="traffic-item">
                  <span>Google</span>
                  <div className="bar"><div className="fill" style={{width: '30%'}}></div></div>
                </div>
                <div className="traffic-item">
                  <span>YouTube</span>
                  <div className="bar"><div className="fill" style={{width: '20%'}}></div></div>
                </div>
                <div className="traffic-item">
                  <span>Instagram</span>
                  <div className="bar"><div className="fill highlight" style={{width: '60%'}}></div></div>
                </div>
                <div className="traffic-item">
                  <span>Pinterest</span>
                  <div className="bar"><div className="fill" style={{width: '15%'}}></div></div>
                </div>
                <div className="traffic-item">
                  <span>Facebook</span>
                  <div className="bar"><div className="fill" style={{width: '25%'}}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Sidebar Right */}
      <aside className="dash-right-sidebar">
        <div className="dash-right-section">
          <div className="right-title">Notifications</div>
          <div className="notification-item">
            <div className="icon-circle"></div>
            <div className="notif-text">
              <p>You fixed a bug.</p>
              <span>Just now</span>
            </div>
          </div>
          <div className="notification-item">
            <div className="icon-circle outline"></div>
            <div className="notif-text">
              <p>New user registered.</p>
              <span>59 minutes ago</span>
            </div>
          </div>
          <div className="notification-item">
            <div className="icon-circle"></div>
            <div className="notif-text">
              <p>Andi Lane subscribed.</p>
              <span>Today, 11:59 AM</span>
            </div>
          </div>
        </div>

        <div className="dash-right-section">
          <div className="right-title">Activities</div>
          <div className="activity-item">
            <div className="avatar-small"></div>
            <div className="notif-text">
              <p>Changed the style.</p>
              <span>Just now</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="avatar-small"></div>
            <div className="notif-text">
              <p>Released a new version.</p>
              <span>59 minutes ago</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default DashboardMockup;
