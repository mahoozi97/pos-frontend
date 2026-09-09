import { BiSolidDish } from "react-icons/bi";
import { MdCategory, MdTableBar } from "react-icons/md";
import Metrics from "../components/dashboard/Metrics";
import RecentOrders from "../components/dashboard/RecentOrders";
import { useState } from "react";
import AddTableModal from "../components/dashboard/AddTableModal";
import AddCategoryModal from "../components/dashboard/AddCategoryModal";
import AddItemModal from "../components/dashboard/AddItemModal";
import RecentPayments from "../components/dashboard/RecentPayments";
import MenuManager from "../components/dashboard/MenuManager";

const buttons = [
  { label: "Add Table", icon: <MdTableBar />, action: "table" },
  { label: "Add Category", icon: <MdCategory />, action: "category" },
  { label: "Add Item", icon: <BiSolidDish />, action: "item" },
];

const tabs = ["Metrics", "Orders", "Payment", "Items"];

const Dashboard = () => {
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Metrics");

  const [itemdata, setItemData] = useState(null); // for editing
  const [categoryData, setCategoryData] = useState(null); // for editing

  const handleOpenModal = (action) => {
    if (action === "table") setIsTableModalOpen(true);
    if (action === "category") setIsCategoryModalOpen(true);
    if (action === "item") setIsItemModalOpen(true);
  };

  return (
    <div className="bg-[#1f1f1f]">
      <div className="container mx-auto flex items-center justify-between py-14 px-6 md:px-4">
        <div className="flex items-center gap-3">
          {buttons.map(({ label, icon, action }) => {
            return (
              <button
                key={label}
                onClick={() => handleOpenModal(action)}
                className="bg-[#1a1a1a] hover:bg-[#262626] px-8 py-3 rounded-lg text-[#f5f5f5] font-semibold text-md flex items-center gap-3"
              >
                {label} {icon}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {tabs.map((tab) => {
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${activeTab === tab ? "bg-[#f6b100]" : "bg-[#1a1a1a] hover:bg-[#262626]"}  px-8 py-3 rounded-lg text-[#f5f5f5] font-semibold text-md flex items-center gap-3`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>
      {activeTab === "Metrics" && <Metrics />}
      {activeTab === "Orders" && <RecentOrders />}
      {activeTab === "Payment" && <RecentPayments />}
      {activeTab === "Items" && (
        <MenuManager
          setIsItemModalOpen={setIsItemModalOpen}
          setItemData={setItemData}
          setIsCategoryModalOpen={setIsCategoryModalOpen}
          setCategoryData={setCategoryData}
        />
      )}

      {isTableModalOpen && (
        <AddTableModal setIsTableModalOpen={setIsTableModalOpen} />
      )}
      {isCategoryModalOpen && (
        <AddCategoryModal setIsCategoryModalOpen={setIsCategoryModalOpen} categoryData={categoryData} setCategoryData={setCategoryData} />
      )}
      {isItemModalOpen && (
        <AddItemModal
          setIsItemModalOpen={setIsItemModalOpen}
          itemData={itemdata}
          setItemData={setItemData}
        />
      )}
    </div>
  );
};

export default Dashboard;
