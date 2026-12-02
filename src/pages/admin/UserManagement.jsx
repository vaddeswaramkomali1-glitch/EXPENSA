
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  MoreHorizontal,
  ChevronDown,
  Filter,
  Mail,
  X,
} from "lucide-react";

import AnimatedCard from "../../components/AnimatedCard";
import StatCard from "../../components/StatCard";
import Modal from "../../components/Modal";
import AnimatedButton from "../../components/AnimatedButton";
import EmptyState from "../../components/EmptyState";
import { useToast } from "../../context/ToastContext";

import "./UserManagement.css";

// DEMO USERS — Replace with Supabase records later.
const initialUsers = [
  {
    id: 1,
    name: "Ananya Sharma",
    email: "ananya@example.com",
    role: "user",
    status: "active",
    joined: "Nov 29, 2026",
    initials: "AS",
  },
  {
    id: 2,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    role: "user",
    status: "active",
    joined: "Nov 28, 2026",
    initials: "RK",
  },
  {
    id: 3,
    name: "Priya Reddy",
    email: "priya@example.com",
    role: "user",
    status: "active",
    joined: "Nov 27, 2026",
    initials: "PR",
  },
  {
    id: 4,
    name: "Arjun Rao",
    email: "arjun@example.com",
    role: "user",
    status: "pending",
    joined: "Nov 26, 2026",
    initials: "AR",
  },
  {
    id: 5,
    name: "Meera Nair",
    email: "meera@example.com",
    role: "admin",
    status: "active",
    joined: "Nov 24, 2026",
    initials: "MN",
  },
  {
    id: 6,
    name: "Karthik Reddy",
    email: "karthik@example.com",
    role: "user",
    status: "inactive",
    joined: "Nov 22, 2026",
    initials: "KR",
  },
];

function UserManagement() {
  const { success, error } = useToast();

  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");

  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);

  const [openMenu, setOpenMenu] = useState(null);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || user.status === statusFilter;

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [users, searchTerm, statusFilter, roleFilter]);

  const activeCount = users.filter(
    (user) => user.status === "active"
  ).length;

  const inactiveCount = users.filter(
    (user) => user.status === "inactive"
  ).length;

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const handleStatusChange = (userId) => {
    const target = users.find((user) => user.id === userId);

    if (!target) return;

    const nextStatus =
      target.status === "active" ? "inactive" : "active";

    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId
          ? { ...user, status: nextStatus }
          : user
      )
    );

    setOpenMenu(null);

    success(
      "Account status updated",
      `${target.name} is now ${nextStatus}. This change is currently local demo data.`
    );
  };

  const handleRoleChange = (userId) => {
    const target = users.find((user) => user.id === userId);

    if (!target) return;

    const nextRole = target.role === "admin" ? "user" : "admin";

    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId
          ? { ...user, role: nextRole }
          : user
      )
    );

    setOpenMenu(null);

    success(
      "Role updated",
      `${target.name} now has the ${nextRole} demo role.`
    );
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowUserDetails(true);
    setOpenMenu(null);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setRoleFilter("all");
  };

  return (
    <div className="user-management-page">

      {/* Page Header */}
      <motion.div
        className="user-management-header"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="um-eyebrow">
            ADMINISTRATION / USERS
          </span>

          <h1>User Management</h1>

          <p>
            View registered members and manage platform access.
          </p>
        </div>

        <div className="um-header-count">
          <Users size={18} />
          <span>{users.length} Demo Accounts</span>
        </div>
      </motion.div>

      {/* Statistics */}
      <section className="um-stats-grid">
        <StatCard
          title="Total Users"
          value={users.length.toString()}
          description="All registered demo accounts"
          icon={Users}
          delay={0.05}
        />

        <StatCard
          title="Active Users"
          value={activeCount.toString()}
          description="Accounts currently active"
          icon={UserCheck}
          delay={0.1}
        />

        <StatCard
          title="Inactive Users"
          value={inactiveCount.toString()}
          description="Accounts currently inactive"
          icon={UserX}
          delay={0.15}
        />

        <StatCard
          title="Administrators"
          value={adminCount.toString()}
          description="Accounts with demo admin role"
          icon={ShieldCheck}
          delay={0.2}
        />
      </section>

      {/* User Table */}
      <AnimatedCard className="um-table-card" delay={0.2}>

        <div className="um-table-heading">
          <div>
            <span className="um-section-eyebrow">
              PLATFORM COMMUNITY
            </span>
            <h2>Registered Accounts</h2>
            <p>Search and manage user accounts.</p>
          </div>

          <span className="um-result-count">
            {filteredUsers.length} results
          </span>
        </div>

        {/* Search and Filters */}
        <div className="um-toolbar">

          <div className="um-search-box">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search users"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="um-filter-group">
            <div className="um-filter-control">
              <Filter size={15} />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter by account status"
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>

              <ChevronDown size={14} />
            </div>

            <div className="um-filter-control">
              <ShieldCheck size={15} />

              <select
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
                aria-label="Filter by role"
              >
                <option value="all">All roles</option>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>

              <ChevronDown size={14} />
            </div>

            <button
              type="button"
              className="um-clear-filters"
              onClick={clearFilters}
            >
              Clear
            </button>
          </div>

        </div>

        {/* Table */}
        <div className="um-table-wrapper">
          <table className="um-table">

            <thead>
              <tr>
                <th>USER</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>JOINED DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <td>
                    <div className="um-user-cell">
                      <div className="um-avatar">
                        {user.initials}
                      </div>

                      <div className="um-user-info">
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className={`um-role-badge ${
                      user.role === "admin"
                        ? "um-role-admin"
                        : "um-role-user"
                    }`}>
                      {user.role === "admin" ? (
                        <ShieldCheck size={13} />
                      ) : (
                        <Users size={13} />
                      )}

                      {user.role}
                    </span>
                  </td>

                  <td>
                    <span className={`um-status-badge um-status-${user.status}`}>
                      <span />
                      {user.status}
                    </span>
                  </td>

                  <td className="um-date-cell">
                    {user.joined}
                  </td>

                  <td>
                    <div className="um-action-cell">
                      <button
                        type="button"
                        className="um-view-button"
                        onClick={() => handleViewUser(user)}
                      >
                        View
                      </button>

                      <div className="um-menu-wrapper">
                        <button
                          type="button"
                          className="um-more-button"
                          onClick={() =>
                            setOpenMenu(
                              openMenu === user.id ? null : user.id
                            )
                          }
                          aria-label={`More actions for ${user.name}`}
                          aria-expanded={openMenu === user.id}
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {openMenu === user.id && (
                          <div className="um-dropdown-menu">
                            <button
                              type="button"
                              onClick={() => handleRoleChange(user.id)}
                            >
                              <ShieldCheck size={15} />
                              Make {user.role === "admin" ? "User" : "Admin"}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleStatusChange(user.id)}
                            >
                              {user.status === "active" ? (
                                <UserX size={15} />
                              ) : (
                                <UserCheck size={15} />
                              )}

                              {user.status === "active"
                                ? "Deactivate"
                                : "Activate"}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>

          </table>

          {filteredUsers.length === 0 && (
            <EmptyState
              type="search"
              title="No users found"
              description="Try changing your search or filter settings."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          )}
        </div>

        <div className="um-table-footer">
          <span>
            Showing {filteredUsers.length} of {users.length} demo accounts
          </span>

          <span className="um-demo-label">
            DEMO DATA
          </span>
        </div>

      </AnimatedCard>

      {/* User Details Modal */}
      <Modal
        isOpen={showUserDetails}
        onClose={() => setShowUserDetails(false)}
        title="User Details"
        size="medium"
      >
        {selectedUser && (
          <div className="um-user-details-modal">

            <div className="um-modal-profile">
              <div className="um-modal-avatar">
                {selectedUser.initials}
              </div>

              <h3>{selectedUser.name}</h3>
              <p>{selectedUser.email}</p>

              <span className={`um-role-badge ${
                selectedUser.role === "admin"
                  ? "um-role-admin"
                  : "um-role-user"
              }`}>
                {selectedUser.role}
              </span>
            </div>

            <div className="um-modal-information">
              <div>
                <span>Account ID</span>
                <strong>EXP-{selectedUser.id.toString().padStart(4, "0")}</strong>
              </div>

              <div>
                <span>Account status</span>
                <strong className={`um-modal-status um-modal-${selectedUser.status}`}>
                  {selectedUser.status}
                </strong>
              </div>

              <div>
                <span>Registration date</span>
                <strong>{selectedUser.joined}</strong>
              </div>

              <div>
                <span>Email address</span>
                <strong>{selectedUser.email}</strong>
              </div>
            </div>

            <AnimatedButton
              variant="outline"
              fullWidth
              onClick={() => setShowUserDetails(false)}
            >
              Close Details
            </AnimatedButton>

          </div>
        )}
      </Modal>

      <p className="um-security-note">
        <ShieldCheck size={15} />
        Role and status changes currently affect local demo data only.
        Real account permissions will be enforced through Supabase.
      </p>

    </div>
  );
}

export default UserManagement;
