import WelcomeCard from '../components/WelcomeCard';
import SubscriptionCard from '../components/SubscriptionCard';
import DashboardCard from '../components/DashboardCard';
import TrafficChart from '../components/TrafficChart';
import RevenueChart from '../components/RevenueChart';
import ContactChart from '../components/ContactChart';

function Dashboard() {
  return (
    <div className="space-y-6">
      <WelcomeCard />
      <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
        <div className="grid gap-6 md:grid-cols-2">
          <DashboardCard title="Create Website" value="Quick Start" description="Launch a new website with drag and drop templates." />
          <DashboardCard title="Create Funnel" value="Funnel Builder" description="Build a high-converting funnel in minutes." />
          <DashboardCard title="Create Course" value="Online Courses" description="Publish your first course in a few steps." />
          <DashboardCard title="Create Product" value="Digital Product" description="Sell products with checkout pages and upsells." />
        </div>
        <SubscriptionCard />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <TrafficChart />
        <div className="grid gap-6">
          <RevenueChart />
          <ContactChart />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
