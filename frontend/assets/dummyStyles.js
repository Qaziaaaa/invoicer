// src/assets/dummyStyles.js — Planr Dark Theme (#0b0a0e / #141416 / #ff4c00 / Inter + Playfair Display)

export const aiInvoiceModalStyles = {
  overlay: "fixed inset-0 z-50 flex items-center justify-center p-4",
  backdrop: "absolute inset-0 bg-black/70 backdrop-blur-sm",
  modal: "relative max-w-3xl w-full bg-[#141416] border border-white/10 rounded-2xl shadow-2xl p-6 z-10 text-white",
  title: "inline-flex items-center gap-2 py-2 pb-4 text-white transition-all duration-200 font-semibold text-lg group",
  description: "text-sm text-zinc-400 mt-1",
  closeButton: "text-zinc-400 hover:text-white transition-colors",
  label: "block text-xs font-medium text-zinc-300 mb-2",
  textarea: "w-full rounded-xl border text-white placeholder-zinc-500 border-white/15 bg-[#0b0a0e] px-4 py-3 text-sm resize-vertical focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00]",
  error: "mt-3 text-sm text-[#ff7a45]",
  actions: "mt-5 flex justify-end gap-3",
  cancelButton: "px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 text-sm font-medium transition-colors",
  generateButton: "px-5 py-2 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white text-sm font-semibold disabled:opacity-60 transition-colors shadow-lg shadow-[#ff4c00]/20"
};

export const businessProfileStyles = {
  // Layout
  pageContainer: "space-y-8 font-sans text-[#e7e7e7]",

  // Header
  headerContainer: "text-center lg:text-left",
  headerTitle: "text-3xl lg:text-4xl font-semibold text-white tracking-tight",
  headerSubtitle: "mt-2 text-base lg:text-lg text-zinc-400 max-w-3xl",

  // Cards/Sections
  cardContainer: "bg-[#141416] backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-xl",
  cardHeaderContainer: "flex items-center gap-3 mb-6",
  cardIconContainer: "p-2.5 rounded-xl",
  cardTitle: "text-xl whitespace-nowrap font-semibold text-white",

  // Grid
  gridCols1: "grid grid-cols-1 gap-6",
  gridCols2: "grid grid-cols-1 md:grid-cols-2 gap-6",
  gridCols2Lg: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8",
  gridColSpan2: "md:col-span-2",

  // Form Elements
  label: "block text-sm font-medium text-zinc-300 mb-2",
  input: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  textarea: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",

  // Upload Areas
  uploadArea: "border-2 border-dashed border-white/15 bg-[#0b0a0e]/60 rounded-2xl p-6 transition-all duration-300 hover:border-[#ff4c00]/50 group",
  uploadIconContainer: "w-16 h-16 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400",
  uploadSmallIconContainer: "w-12 h-12 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400",
  uploadTextTitle: "text-sm font-medium text-white",
  uploadTextSubtitle: "text-xs text-zinc-400 mt-1",

  // Image Previews
  imagePreviewContainer: "text-center space-y-4",
  logoPreview: "w-40 h-32 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white p-2",
  stampPreview: "w-32 h-24 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white p-2",
  signaturePreview: "w-32 h-20 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white p-2",

  // Buttons
  buttonGroup: "flex flex-wrap gap-2 justify-center sm:gap-3 md:gap-4",
  changeButton: "inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-xl bg-[#ff4c00]/15 text-[#ff7a45] border border-[#ff4c00]/30 hover:bg-[#ff4c00]/25 transition-all duration-200 cursor-pointer font-medium text-sm sm:text-base",
  removeButton: "inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 transition-all duration-200 font-medium text-sm sm:text-base",

  // Tax Section
  taxContainer: "bg-[#1b1a20] rounded-2xl p-6 border border-white/10",
  taxInput: "w-32 rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200 font-medium text-center",
  taxHelpText: "text-xs text-zinc-400 mt-3",

  // Action Buttons
  actionContainer: "bg-[#141416] backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl",
  actionInnerContainer: "flex flex-col sm:flex-row items-center justify-between gap-4",
  actionButtonGroup: "flex flex-wrap items-center gap-2 sm:gap-3 justify-center sm:justify-start",
  saveButton: "inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 md:px-7 md:py-3.5 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white font-semibold text-sm sm:text-base transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-[#ff4c00]/25 disabled:opacity-50 disabled:cursor-not-allowed",
  resetButton: "inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 md:px-7 md:py-3.5 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:border-white/25 transition-all duration-200 font-medium text-sm sm:text-base",

  // Animation
  hoverScale: "group-hover:scale-105 transition-transform duration-300"
};

export const iconColors = {
  business: "bg-[#ff4c00]/15 text-[#ff4c00] border border-[#ff4c00]/25",
  branding: "bg-[#5651da]/20 text-[#8b87ff] border border-[#5651da]/30",
  assets: "bg-white/10 text-zinc-200 border border-white/15"
};

export const customStyles = {
  inputPlaceholder: "text-zinc-500",
  taxPercentage: "text-2xl font-bold text-white"
};

export const aiReminderModalStyles = {
  overlay: "fixed inset-0 z-50 flex items-center justify-center p-4",
  backdrop: "absolute inset-0 bg-black/70 backdrop-blur-sm",
  modal: "relative max-w-2xl w-full bg-[#141416] border border-white/10 rounded-2xl shadow-2xl p-6 z-10 text-white",
  title: "text-lg font-semibold text-white",
  description: "text-sm text-zinc-400 mt-1",
  closeButton: "text-zinc-400 hover:text-white",
  label: "block text-sm font-medium text-zinc-300",
  textarea: "mt-1 w-full text-white bg-[#0b0a0e] rounded-xl border border-white/15 px-3 py-2 text-sm focus:outline-none focus:border-[#ff4c00]",
  error: "mt-3 text-sm text-[#ff7a45]",
  previewHeader: "text-sm font-medium text-white",
  previewHelper: "text-xs text-zinc-400",
  previewBox: "mt-2 bg-[#0b0a0e] border border-white/10 text-zinc-200 rounded-xl p-3 min-h-[120px] text-sm whitespace-pre-wrap",
  previewPlaceholder: "text-zinc-500",
  previewPlaceholderHighlight: "font-medium text-zinc-300",
  actions: "mt-4 flex items-center justify-end gap-3",
  resetButton: "px-3 py-2 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 text-sm",
  copyButton: "px-3 py-2 rounded-xl border border-white/15 text-sm",
  copyButtonEnabled: "bg-white/5 text-white hover:bg-white/10",
  copyButtonDisabled: "opacity-50 cursor-not-allowed",
  generateButton: "px-4 py-2 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white text-sm font-semibold"
};

export const createInvoiceStyles = {
  // Layout
  pageContainer: "space-y-8 font-sans text-[#e7e7e7]",
  mainGrid: "grid lg:grid-cols-3 gap-8",
  leftColumn: "lg:col-span-2 space-y-8",
  rightColumn: "space-y-8",

  // Header
  headerContainer: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4",
  headerTitle: "text-3xl lg:text-4xl font-semibold text-white tracking-tight",
  headerSubtitle: "mt-2 text-base lg:text-lg text-zinc-400 max-w-3xl",
  headerButtonContainer: "flex items-center gap-3",

  // Cards/Sections
  cardContainer: "bg-[#141416] backdrop-blur-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-white/10 shadow-xl w-full",
  cardSmallContainer: "bg-[#141416] backdrop-blur-xl rounded-2xl p-3 sm:p-4 md:p-6 border border-white/10 shadow-xl w-full",
  cardHeaderContainer: "flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 mb-4 sm:mb-6",
  cardHeaderWithButton: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-6",
  cardHeaderLeft: "flex items-center gap-2 sm:gap-3",
  cardIconContainer: "p-2 rounded-xl w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 flex items-center justify-center",
  cardTitle: "text-xl sm:text-2xl font-semibold text-white",
  cardSubtitle: "text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4",

  // Grid
  gridCols1: "grid grid-cols-1 gap-6",
  gridCols2: "grid grid-cols-1 md:grid-cols-2 gap-6",
  gridCols3: "grid grid-cols-1 md:grid-cols-3 gap-6",
  gridCols2Lg: "grid grid-cols-1 lg:grid-cols-2 gap-8",
  gridColSpan2: "md:col-span-2",

  // Form Elements
  label: "block text-sm font-medium text-zinc-300 mb-2",
  labelWithMargin: "block text-sm font-medium text-zinc-300 mb-3",
  input: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  inputMedium: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200 font-medium",
  inputCenter: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200 text-center font-medium",
  textarea: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  inputSmall: "w-full rounded-xl border text-zinc-200 border-white/15 px-4 py-3 bg-[#0b0a0e] placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200 text-sm",

  // Buttons
  previewButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:border-white/25 transition-all duration-200 font-medium shadow-sm",
  saveButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white font-semibold transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-[#ff4c00]/25 disabled:opacity-50 disabled:cursor-not-allowed",
  saveProfileButton: "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff4c00]/15 text-[#ff7a45] border border-[#ff4c00]/30 hover:bg-[#ff4c00]/25 transition-all duration-200 text-sm font-medium",
  addItemButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-dashed border-white/15 text-zinc-300 hover:border-[#ff4c00]/50 hover:text-white transition-all duration-200 font-medium w-full justify-center group",

  // Currency & Status
  currencyContainer: "flex gap-3",
  currencyButton: "flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all duration-200 flex-1",
  currencyButtonActive1: "border-[#ff4c00] bg-[#ff4c00]/15 text-white shadow-sm",
  currencyButtonActive2: "border-[#5651da] bg-[#5651da]/20 text-white shadow-sm",
  currencyButtonInactive: "border-white/10 bg-[#0b0a0e] text-zinc-400 hover:border-white/25 hover:text-white",
  statusContainer: "flex flex-wrap gap-2",
  statusButton: "relative overflow-hidden rounded-full transition-all duration-200 ease-out",
  statusButtonActive: "ring-2 ring-offset-2 ring-offset-[#141416] ring-[#ff4c00] transform scale-105",
  statusButtonInactive: "opacity-75 hover:opacity-100 hover:scale-105",
  statusDropdown: "mt-2 sm:hidden w-full px-3 py-2 border border-white/15 bg-[#0b0a0e] text-white rounded-xl focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  currencyBadge: "text-sm text-[#ff7a45] bg-[#ff4c00]/15 border border-[#ff4c00]/30 px-3 py-1 rounded-lg font-medium",

  // Desktop header (lg+)
  itemsTableHeader:
    "hidden lg:grid lg:grid-cols-12 gap-4 mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 items-center min-w-0",

  // Row
  itemsTableRow:
    "grid grid-cols-6 sm:grid-cols-12 lg:grid-cols-12 gap-4 items-center group hover:bg-white/[0.03] p-3 rounded-xl transition-all duration-200 min-w-0 border border-transparent hover:border-white/5",

  // Description input
  itemsInput:
    "rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200 w-full min-w-0 overflow-hidden truncate text-sm sm:text-base",

  // Numeric inputs
  itemsNumberInput:
    "rounded-xl border border-white/15 px-3 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200 text-right w-full min-w-0 overflow-x-auto whitespace-nowrap text-sm sm:text-base",

  // Total
  itemsTotal:
    "text-center font-semibold text-white flex items-center justify-center min-w-0 max-w-full break-words text-left text-sm sm:text-base",

  // Remove button
  itemsRemoveButton:
    "flex items-center justify-center p-2 rounded-lg text-rose-400 hover:bg-rose-500/15 transition-all duration-200 focus:outline-none",

  itemsFieldLabel: "block text-xs font-medium text-zinc-400 mb-1",
  itemsListWrapper: "space-y-4",
  itemRow: "min-w-0",
  itemColDescription: "col-span-6 sm:col-span-6 md:col-span-6 lg:col-span-3 min-w-0",
  itemColQuantity: "col-span-6 sm:col-span-2 md:col-span-2 lg:col-span-2 min-w-0",
  itemColUnitPrice: "col-span-6 sm:col-span-2 md:col-span-2 lg:col-span-3 min-w-0",
  itemColTotal: "col-span-6 sm:col-span-1 md:col-span-1 lg:col-span-3 min-w-0",
  itemColRemove: "col-span-6 sm:col-span-1 md:col-span-1 lg:col-span-1 flex justify-center min-w-0",

  // Upload Areas
  uploadArea: "border-2 border-dashed border-white/15 bg-[#0b0a0e]/60 rounded-2xl p-6 transition-all duration-300 hover:border-[#ff4c00]/50 group",
  uploadSmallArea: "border-2 border-dashed border-white/15 bg-[#0b0a0e]/60 rounded-2xl p-6 transition-all duration-300 hover:border-[#ff4c00]/50 group",
  imagePreviewContainer: "text-center space-y-4",
  logoPreview: "w-32 h-24 lg:w-28 lg:h-20 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white p-2",
  stampPreview: "w-24 h-20 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white p-2",
  signaturePreview: "w-24 h-16 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-white p-2",
  buttonGroup: "flex lg:flex-col xl:flex-row gap-2 justify-center",
  changeButton: "inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#ff4c00]/15 text-[#ff7a45] border border-[#ff4c00]/30 hover:bg-[#ff4c00]/25 transition-all duration-200 cursor-pointer text-sm font-medium",
  removeButton: "inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 transition-all duration-200 text-sm font-medium",
  uploadIconContainer: "w-12 h-12 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400",
  uploadSmallIconContainer: "w-10 h-10 mx-auto rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400",
  uploadTextTitle: "text-sm font-medium text-white",
  uploadTextSubtitle: "text-xs text-zinc-400 mt-1",

  // Summary & Tax
  summaryRow: "flex items-center justify-between py-3 border-b border-white/10",
  summaryLabel: "text-sm font-medium text-zinc-400",
  summaryValue: "font-semibold text-white",
  taxRow: "flex items-center justify-between py-2",
  totalRow: "flex items-center justify-between py-3 border-t border-white/10",
  totalLabel: "text-lg font-bold text-white",
  totalValue: "text-lg font-bold text-[#ff4c00]",

  // Animation
  hoverScale: "group-hover:scale-105 transition-transform duration-300",
  iconHover: "group-hover:scale-110 transition-transform"
};

export const createInvoiceIconColors = {
  invoice: "bg-[#ff4c00]/15 text-[#ff4c00] border border-[#ff4c00]/25",
  billFrom: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
  billTo: "bg-[#5651da]/20 text-[#8b87ff] border border-[#5651da]/30",
  items: "bg-amber-500/15 text-amber-400 border border-amber-500/25"
};

export const createInvoiceCustomStyles = {
  inputPlaceholder: "text-zinc-500",
  currencySymbol: "text-lg font-semibold text-white"
};

export const appShellStyles = {
  // Layout
  root: "min-h-screen bg-[#0b0a0e] text-[#e7e7e7] font-sans",
  layout: "lg:flex",

  // Desktop Sidebar
  sidebar: "hidden lg:block bg-[#141416] border-r border-white/10 transition-all duration-500 ease-in-out relative",
  sidebarCollapsed: "w-20",
  sidebarExpanded: "w-80",
  sidebarGradient: "absolute inset-0 bg-gradient-to-b from-[#ff4c00]/[0.04] to-transparent pointer-events-none",
  sidebarContainer: "px-6 py-8 h-full flex flex-col justify-between relative z-10",

  // Logo Area
  logoContainer: "mb-12 flex items-center",
  logoContainerCollapsed: "justify-center",
  logoLink: "inline-flex items-center gap-3 group transition-all duration-300",
  logoImage: "h-7 w-auto object-contain",
  logoTextContainer: "",
  logoText: "font-semibold text-xl text-white tracking-tight",
  logoUnderline: "h-0.5 w-0 group-hover:w-full bg-[#ff4c00] transition-all duration-500 mt-1",
  collapseButton: "p-2 ml-auto rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-all duration-300 group",

  // Navigation
  nav: "space-y-2",
  sidebarLink: "group flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ease-out",
  sidebarLinkCollapsed: "justify-center",
  sidebarLinkActive: "bg-[#ff4c00]/15 text-white border border-[#ff4c00]/30 shadow-sm",
  sidebarLinkInactive: "text-zinc-400 hover:text-white hover:bg-white/5",
  sidebarIcon: "transition-all duration-300",
  sidebarIconActive: "text-[#ff4c00] scale-110",
  sidebarIconInactive: "text-zinc-500 group-hover:text-zinc-200 group-hover:scale-105",
  sidebarText: "flex-1 transition-all duration-300",
  sidebarActiveIndicator: "w-1.5 h-1.5 rounded-full bg-[#ff4c00] animate-pulse",

  // User Area
  userSection: "mt-auto",
  userDivider: "border-t border-white/10 pt-6",
  userDividerCollapsed: "px-1",
  userDividerExpanded: "px-2",
  logoutButton: "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-all duration-300 group",
  logoutIcon: "w-5 h-5 group-hover:scale-110 transition-transform",
  collapseSection: "mt-4 flex justify-center",
  collapseButtonInner: "flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 hover:border-white/25 hover:bg-white/5 transition-all duration-300 text-xs text-zinc-400 hover:text-white",
  collapseButtonCollapsed: "justify-center w-10",

  // Mobile Sidebar
  mobileOverlay: "lg:hidden fixed inset-0 z-50",
  mobileBackdrop: "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300",
  mobileSidebar: "absolute inset-y-0 left-0 w-80 bg-[#141416] border-r border-white/10 p-6 overflow-auto transform transition-transform duration-300",
  mobileHeader: "mb-8 flex items-center justify-between",
  mobileLogoLink: "inline-flex items-center gap-3",
  mobileLogoImage: "h-7 w-auto object-contain",
  mobileLogoText: "font-semibold text-lg text-white",
  mobileCloseButton: "p-2 rounded-lg border border-white/10 hover:border-white/25 hover:bg-white/5 transition-all duration-300",
  mobileCloseIcon: "w-5 h-5 text-zinc-300",
  mobileNav: "space-y-2",
  mobileNavLink: "flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-300",
  mobileNavLinkActive: "bg-[#ff4c00]/15 text-white border border-[#ff4c00]/30",
  mobileNavLinkInactive: "text-zinc-400 hover:text-white hover:bg-white/5",
  mobileLogoutSection: "mt-8 border-t border-white/10 pt-6",
  mobileLogoutButton: "w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-all duration-300",

  // Header
  header: "flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 lg:px-8 bg-[#0b0a0e]/85 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40 transition-all duration-300 min-h-20",
  headerScrolled: "shadow-lg shadow-black/30",
  headerNotScrolled: "shadow-none",
  headerTopSection: "flex items-center justify-between sm:justify-start w-full sm:w-auto py-3 sm:py-0",
  headerContent: "flex items-center gap-3 sm:gap-6",
  mobileMenuButton: "lg:hidden inline-flex items-center justify-center p-2 sm:p-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300",
  mobileMenuIcon: "w-5 h-5 text-white",
  desktopCollapseButton: "hidden lg:flex items-center justify-center p-2 rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white transition-all duration-300",
  welcomeContainer: "flex flex-col",
  welcomeTitle: "text-lg sm:text-xl lg:text-2xl font-semibold text-white tracking-tight",
  welcomeName: "font-playfair text-[#ff4c00] font-medium",
  welcomeSubtitle: "text-xs sm:text-sm text-zinc-400 mt-0.5 sm:mt-1",
  mobileUserAvatar: "lg:hidden flex items-center gap-2",
  mobileAvatar: "w-8 h-8 rounded-xl bg-[#ff4c00] flex items-center justify-center text-white text-xs font-semibold shadow-lg",

  // Header Actions
  headerActions: "flex items-center justify-between sm:justify-end gap-3 sm:gap-4 pb-3 sm:pb-0 border-t border-white/10 sm:border-t-0 pt-3 sm:pt-0",
  ctaButton: "group inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white font-semibold shadow-lg shadow-[#ff4c00]/25 transform hover:scale-[1.02] transition-all duration-300 text-sm sm:text-base flex-1 sm:flex-none justify-center",
  ctaIcon: "w-4 h-4 text-white",
  ctaArrow: "w-0 group-hover:w-2 group-hover:ml-1 transition-all duration-300 overflow-hidden hidden sm:block",
  userSectionDesktop: "lg:flex md:flex items-center gap-4 pl-4 border-l border-white/10",
  userInfo: "hidden sm:block text-right",
  userName: "text-sm font-medium text-white",
  userEmail: "text-xs text-zinc-400",
  userAvatarContainer: "relative",
  userAvatar: "w-11 h-11 rounded-xl bg-gradient-to-br from-[#ff4c00] to-[#cf3d00] flex items-center justify-center text-white font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer group",
  userAvatarBorder: "absolute inset-0 rounded-xl border border-white/20 group-hover:border-white/40 transition-all duration-300",
  userStatus: "absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#0b0a0e] shadow-sm",

  // Main Content
  main: "p-4 sm:p-6 lg:p-8",
  mainContainer: "max-w-7xl mx-auto"
};

export const dashboardStyles = {
  // Layout
  pageContainer: "space-y-8 font-sans text-[#e7e7e7] pb-12",

  // Header
  headerContainer: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-white/10",
  headerTitle: "text-3xl lg:text-4xl font-semibold text-white tracking-tight flex items-center gap-3",
  headerSubtitle: "mt-1.5 text-sm lg:text-base text-zinc-400 max-w-2xl",

  // KPI Grid
  kpiGrid: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5",

  // Main Content Grid
  mainGrid: "grid grid-cols-1 xl:grid-cols-3 gap-8 items-start",
  sidebarColumn: "xl:col-span-1 space-y-6",
  contentColumn: "xl:col-span-2 space-y-6",

  // Cards
  cardContainer: "bg-[#141416] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden",
  cardContainerOverflow: "bg-[#141416] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden",

  // Quick Stats Card
  quickStatsCard: "bg-gradient-to-br from-[#18171c] via-[#141416] to-[#24130b] border border-[#ff4c00]/30 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden group",
  quickStatsTitle: "font-semibold text-base text-white flex items-center justify-between",
  quickStatsRow: "flex justify-between items-center py-2.5 border-b border-white/5 last:border-0",
  quickStatsLabel: "text-zinc-400 text-sm",
  quickStatsValue: "font-semibold text-white",

  // Quick Actions
  quickActionsContainer: "space-y-2.5",
  quickActionButton: "w-full flex items-center gap-3.5 p-3 rounded-xl transition-all duration-200 group text-left",
  quickActionIconContainer: "p-2.5 rounded-xl transition-all duration-300 group-hover:scale-110",
  quickActionText: "font-medium text-sm text-white group-hover:text-[#ff7a45] transition-colors",
  quickActionSubtext: "text-xs text-zinc-400 block mt-0.5",

  // Quick Action Color Variants
  quickActionBlue: "bg-[#ff4c00]/10 border border-[#ff4c00]/25 hover:bg-[#ff4c00]/20 hover:border-[#ff4c00]/40",
  quickActionPurple: "bg-[#5651da]/10 border border-[#5651da]/25 hover:bg-[#5651da]/20 hover:border-[#5651da]/40",
  quickActionGray: "bg-white/[0.03] border border-white/10 hover:bg-white/[0.07] hover:border-white/20",

  // Table Styles
  tableHeader: "px-6 py-5 border-b border-white/10 bg-[#17171a]",
  tableHeaderContent: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
  tableTitle: "text-lg font-semibold text-white flex items-center gap-2",
  tableSubtitle: "text-xs text-zinc-400 mt-1",
  tableActionButton: "inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[#ff7a45] bg-[#ff4c00]/10 border border-[#ff4c00]/20 hover:bg-[#ff4c00]/20 hover:border-[#ff4c00]/40 rounded-lg transition-all duration-200",

  // Table
  tableContainer: "overflow-x-auto",
  table: "w-full",
  tableHead: "bg-[#18171b] border-b border-white/10",
  tableHeaderCell: "px-6 py-3.5 text-left text-[11px] font-semibold text-zinc-400 uppercase tracking-wider",
  tableHeaderCellRight: "px-6 py-3.5 text-right text-[11px] font-semibold text-zinc-400 uppercase tracking-wider",
  tableBody: "divide-y divide-white/5",
  tableRow: "hover:bg-white/[0.03] transition-colors duration-150 group cursor-pointer",
  tableCell: "px-6 py-4",

  // Client Avatar
  clientAvatar: "w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff4c00]/20 to-[#5651da]/20 border border-[#ff4c00]/30 flex items-center justify-center text-[#ff7a45] font-bold text-sm group-hover:scale-105 group-hover:border-[#ff4c00]/60 transition-all duration-200 shadow-md",
  clientInfo: "font-medium text-white group-hover:text-[#ff7a45] transition-colors text-sm",
  clientSubInfo: "text-xs text-zinc-400 font-mono mt-0.5",

  // Amount Cell
  amountCell: "font-semibold text-white text-sm",

  // Date Cell
  dateCell: "text-xs text-zinc-300",

  // Action Button
  actionButton: "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-[#ff4c00] rounded-lg border border-white/10 hover:border-[#ff4c00] transition-all duration-200 group/btn shadow-sm",

  // Empty State
  emptyState: "px-6 py-16 text-center",
  emptyStateIcon: "w-12 h-12 mx-auto text-zinc-600 mb-3",
  emptyStateText: "text-zinc-400 space-y-2",
  emptyStateMessage: "font-medium text-zinc-300 text-base",
  emptyStateAction: "inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white text-sm font-semibold shadow-lg shadow-[#ff4c00]/25 transition-all duration-200",

  // Color variants for quick action icons
  quickActionIconBlue: "bg-[#ff4c00]/20 text-[#ff4c00]",
  quickActionIconPurple: "bg-[#5651da]/25 text-[#9e9aff]",
  quickActionIconGray: "bg-white/10 text-zinc-300"
};

export const invoicesStyles = {
  // Layout
  pageContainer: "space-y-8 font-sans text-[#e7e7e7]",

  // Header
  headerContainer: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4",
  headerTitle: "text-3xl lg:text-4xl font-semibold text-white tracking-tight",
  headerSubtitle: "mt-2 text-base lg:text-lg text-zinc-400 max-w-3xl",
  headerActions: "flex items-center gap-3",
  aiButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#ff4c00]/40 bg-[#ff4c00]/10 text-white hover:bg-[#ff4c00]/20 hover:border-[#ff4c00] transition-all duration-200 font-medium shadow-sm group",
  createButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white font-semibold transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-[#ff4c00]/25",

  // Stats Overview
  statsGrid: "grid grid-cols-2 md:grid-cols-4 gap-6",
  statCard: "bg-[#141416] backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl",
  statValue: "text-2xl font-bold text-white",
  statLabel: "text-sm text-zinc-400 mt-1",

  // Filters Section
  filtersCard: "bg-[#141416] backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl",
  filtersHeader: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6",
  filtersHeaderLeft: "flex items-center gap-3",
  filtersIconContainer: "p-2 rounded-xl bg-[#ff4c00]/15 text-[#ff4c00] border border-[#ff4c00]/25",
  filtersTitle: "text-xl font-semibold text-white",
  filtersCount: "text-sm text-zinc-400",
  filtersCountNumber: "font-bold text-white",

  // Filters Grid
  filtersGrid: "grid grid-cols-1 lg:grid-cols-5 gap-4",
  searchContainer: "lg:col-span-2",
  filterLabel: "block text-sm font-medium text-zinc-300 mb-2",
  searchInputContainer: "relative",
  searchIcon: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
  searchInput: "w-full rounded-xl border border-white/15 pl-10 pr-4 py-3 bg-[#0b0a0e] text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  selectInput: "w-full rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",

  // Date Range
  dateRangeContainer: "lg:col-span-2",
  dateRangeFlex: "flex flex-col sm:flex-row sm:items-center gap-3",
  dateInput: "w-full sm:flex-1 min-w-0 rounded-xl border border-white/15 px-4 py-3 bg-[#0b0a0e] text-white focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  dateSeparator: "flex items-center justify-center",
  dateSeparatorText: "text-zinc-500 text-sm",

  // Filters Footer
  filtersFooter: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-6 border-t border-white/10",
  perPageContainer: "flex items-center gap-3",
  perPageLabel: "text-sm font-medium text-zinc-300",
  perPageSelect: "rounded-xl border border-white/15 px-4 py-2 bg-[#0b0a0e] text-white focus:outline-none focus:ring-2 focus:ring-[#ff4c00]/40 focus:border-[#ff4c00] transition-all duration-200",
  resetButton: "inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 transition-all duration-200 font-medium",

  // Table Section
  tableCard: "bg-[#141416] backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl overflow-hidden",
  tableHeader: "px-6 py-5 border-b border-white/10",
  tableHeaderContent: "flex items-center justify-between",
  tableTitle: "text-lg font-semibold text-white",
  tableSubtitle: "text-sm text-zinc-400 mt-1",
  tableSubtitleBold: "font-medium text-white",

  // Table
  tableContainer: "overflow-x-auto",
  table: "w-full",
  tableHead: "bg-[#1b1a20] border-b border-white/10",
  tableHeaderCell: "cursor-pointer px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider hover:bg-white/5 transition-colors duration-150",
  tableHeaderCellRight: "px-6 py-4 text-right text-xs font-semibold text-zinc-400 uppercase tracking-wider",
  tableBody: "divide-y divide-white/10",
  tableRow: "hover:bg-white/[0.03] transition-colors duration-150 group",

  // Client Cell
  clientCell: "px-6 py-4",
  clientContainer: "flex items-center gap-4",
  clientAvatar: "w-12 h-12 rounded-xl bg-[#ff4c00]/15 border border-[#ff4c00]/25 flex items-center justify-center text-[#ff4c00] font-semibold group-hover:scale-110 transition-transform duration-200",
  clientInfo: "font-medium text-white group-hover:text-[#ff4c00] transition-colors",
  clientId: "text-sm text-zinc-400 mt-1",
  clientEmail: "text-xs text-zinc-500 mt-1 hidden md:block",

  // Amount Cell
  amountCell: "px-6 py-4 font-semibold text-white",

  // Status Cell
  statusCell: "px-6 py-4",

  // Date Cell
  dateCell: "px-6 py-4 text-sm text-zinc-300",

  // Actions Cell
  actionsCell: "px-6 py-4 text-right",
  actionsContainer: "flex items-center justify-end gap-2",
  viewButton: "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 group/btn",
  sendButton: "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#ff4c00] hover:text-[#ff7a45] hover:bg-[#ff4c00]/10 rounded-lg transition-all duration-200 group/btn",
  buttonIcon: "w-4 h-4 group-hover/btn:scale-110 transition-transform",

  // Empty State
  emptyState: "px-6 py-12 text-center",
  emptyStateIconContainer: "w-16 h-16 mx-auto bg-white/5 border border-white/10 rounded-full flex items-center justify-center",
  emptyStateIcon: "w-8 h-8 text-zinc-500",
  emptyStateText: "text-zinc-400 space-y-3",
  emptyStateTitle: "font-medium text-lg text-white",
  emptyStateMessage: "text-sm max-w-md mx-auto text-zinc-400",
  emptyStateAction: "text-[#ff4c00] hover:text-[#ff7a45] font-medium",

  // Pagination
  paginationContainer: "px-6 py-4 bg-[#1b1a20] border-t border-white/10",
  pagination: "flex items-center justify-between mt-8 pt-6 border-t border-white/10",
  paginationText: "text-sm text-zinc-400",
  paginationControls: "flex items-center gap-2",
  paginationButton: "flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200",
  paginationNumbers: "flex items-center gap-1",
  paginationNumber: "w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200",
  paginationNumberActive: "bg-[#ff4c00] text-white shadow-lg shadow-[#ff4c00]/25",
  paginationNumberInactive: "text-zinc-400 hover:bg-white/10 hover:text-white"
};

export const featuresStyles = {
  section: "relative py-24 bg-[#0b0a0e] overflow-hidden",
  container: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
};

export const heroStyles = {
  section: "relative bg-[#0b0a0e] text-white"
};

export const invoicePreviewStyles = {
  // Layout — dark Planr workspace around crisp white printable invoice sheet
  pageContainer: "min-h-screen p-6 bg-[#0b0a0e] font-sans",
  container: "max-w-6xl mx-auto",
  noPrint: "no-print",

  // Header Actions
  headerContainer: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6",
  headerTitle: "text-3xl lg:text-4xl font-semibold text-white tracking-tight",
  headerSubtitle: "mt-2 text-base lg:text-lg text-zinc-400",
  headerInvoiceNumber: "font-semibold text-[#ff4c00]",
  headerActions: "flex flex-wrap items-center gap-3",
  sendReminderButton: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:border-white/25 transition-all duration-200 font-medium",
  editInvoiceButton: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:border-white/25 transition-all duration-200 font-medium",
  printButton: "inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white font-semibold transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-[#ff4c00]/25",

  // Invoice Preview Card (Clean printable paper sheet)
  printArea: "print-preview-container bg-white text-gray-900 rounded-2xl shadow-2xl",
  printHeader: "print-preview-header",
  companyInfo: "print-preview-company-info",
  logo: "print-preview-logo",
  invoiceFromLabel: "text-xs font-medium text-gray-500 uppercase tracking-wider mb-1",
  companyName: "text-xl font-bold text-gray-900 mb-2",
  companyAddress: "text-sm text-gray-600 print-preview-address mb-1",
  companyContact: "flex flex-wrap gap-4 text-sm text-gray-600",
  invoiceInfo: "print-preview-invoice-info",
  invoiceTitle: "text-2xl font-bold text-gray-900 mb-2",
  invoiceNumber: "text-lg text-[#ff4c00] font-semibold mb-4",
  invoiceDetails: "space-y-2 text-sm",
  invoiceDetailRow: "flex justify-between gap-6",
  invoiceDetailLabel: "text-gray-600 font-medium",
  invoiceDetailValue: "font-semibold text-gray-900",

  // Status Colors (on printable sheet)
  statusPaid: "text-emerald-600",
  statusUnpaid: "text-[#ff4c00]",
  statusOverdue: "text-rose-600",
  statusDraft: "text-gray-600",

  // Sections
  section: "print-preview-section",
  flexContainer: "print-preview-flex",
  billToLabel: "text-xs font-medium text-gray-500 uppercase tracking-wider mb-2",
  clientName: "font-semibold text-gray-900 text-lg",
  clientDetails: "space-y-1",
  clientText: "text-sm text-gray-600",
  paymentDetailsLabel: "text-xs font-medium text-gray-500 uppercase tracking-wider mb-2",
  paymentDetails: "space-y-2 text-sm",
  paymentDetailRow: "flex justify-between",
  paymentDetailLabel: "text-gray-600",
  paymentDetailValue: "font-medium text-gray-900",

  // Table
  table: "print-preview-table",
  tableHeader: "text-xs font-medium text-gray-500 uppercase tracking-wider",
  tableCell: "font-medium",
  tableCellRight: "text-right",
  tableCellBold: "font-semibold",

  // Notes
  notesLabel: "text-sm font-medium text-gray-700 mb-2",
  notesContent: "text-sm text-gray-600 bg-gray-50 p-3 rounded border",

  // Signature & Stamp
  signatureLabel: "text-sm font-medium text-gray-700 mb-3",
  signatureContainer: "text-center",
  signatureImage: "print-preview-signature mx-auto",
  signatureName: "font-semibold border-t border-gray-300 pt-1",
  signatureTitle: "text-xs text-gray-500 mt-1",
  stampLabel: "text-sm font-medium text-gray-700 mb-3",
  stampContainer: "text-center",
  stampImage: "print-preview-stamp mx-auto",
  placeholderContainer: "h-16 flex items-center justify-center text-sm text-gray-400 border border-dashed border-gray-300 rounded",

  // Totals
  totalsContainer: "print-preview-totals",
  totalsRow: "flex justify-between",
  totalsLabel: "text-sm font-medium text-gray-700",
  totalsValue: "text-sm font-medium text-gray-900",
  totalDivider: "border-t border-gray-300 my-2 pt-2",
  totalAmountLabel: "text-lg font-bold text-gray-900",
  totalAmountValue: "text-lg font-bold text-[#ff4c00]",

  // Footer
  footer: "print-preview-section border-t border-gray-300 pt-4",
  footerText: "text-center text-sm text-gray-500",
  footerSubText: "text-center text-xs text-gray-400 mt-2",

  // Empty State
  emptyStateContainer: "max-w-4xl mx-auto",
  emptyStateCard: "bg-[#141416] backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-xl text-center",
  emptyStateIconContainer: "w-16 h-16 mx-auto bg-[#ff4c00]/15 rounded-full flex items-center justify-center text-[#ff4c00] mb-4",
  emptyStateIcon: "w-8 h-8",
  emptyStateTitle: "text-xl font-semibold text-white",
  emptyStateMessage: "text-zinc-400 mt-2 max-w-md mx-auto",
  emptyStateButton: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff4c00] hover:bg-[#e04300] text-white font-semibold transition-all duration-200 shadow-lg shadow-[#ff4c00]/25"
};

export const pricingStyles = {
  section: "relative py-24 bg-[#0b0a0e]"
};

export const pricingCardStyles = {
  card: "bg-[#141416] border border-white/10 rounded-2xl p-8"
};

export const authStyles = {
  container: "min-h-screen bg-[#0b0a0e] text-white"
};

export const navbarStyles = {
  header: "bg-[#0b0a0e]"
};

export const kpiCardStyles = {
  // Card Container
  cardContainer: "group relative bg-[#141416] backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl hover:border-[#ff4c00]/35 transition-all duration-500 ease-out hover:scale-[1.02] overflow-hidden",

  // Background Effects
  animatedBackground: "absolute inset-0 bg-gradient-to-br from-[#ff4c00]/0 via-[#ff4c00]/0 to-transparent group-hover:from-[#ff4c00]/10 group-hover:via-[#ff4c00]/5 transition-all duration-500 ease-out",
  cornerAccent: "absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#ff4c00]/10 to-transparent rounded-bl-2xl",

  // Content
  content: "relative z-10",
  headerContainer: "flex items-center justify-between",
  mainContent: "flex-1 min-w-0",
  iconTrendContainer: "flex items-center gap-3 mb-3",

  // Icon
  iconContainer: "p-3 rounded-xl bg-gradient-to-br shadow-lg group-hover:scale-110 transition-transform duration-300",
  icon: "w-5 h-5 text-white",

  // Trend Badge
  trendBadge: "inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium",
  trendBadgePositive: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
  trendBadgeNegative: "text-rose-400 bg-rose-500/15 border-rose-500/30",
  trendBadgeNeutral: "text-zinc-300 bg-white/10 border-white/15",
  trendIcon: "w-3 h-3",
  trendIconNegative: "rotate-180",

  // Text Content
  textContent: "space-y-2",
  title: "text-xs font-semibold text-zinc-400 tracking-wider uppercase",
  value: "text-2xl lg:text-3xl font-bold text-white tracking-tight",

  // Hint
  hint: "text-xs text-zinc-400 font-medium flex items-center gap-1",
  hintIcon: "w-3 h-3",

  // Progress Bar
  progressContainer: "mt-4 space-y-2",
  progressLabels: "flex justify-between text-xs text-zinc-400",
  progressBar: "w-full bg-white/10 rounded-full h-1.5 overflow-hidden",
  progressFill: "h-1.5 rounded-full bg-gradient-to-r transition-all duration-1000 ease-out",

  // Icon Color Variants
  iconColors: {
    default: "from-[#ff4c00] to-[#cf3d00]",
    revenue: "from-emerald-500 to-green-600",
    growth: "from-[#ff4c00] to-orange-500",
    document: "from-[#5651da] to-indigo-600",
    clock: "from-amber-500 to-[#ff4c00]"
  },

  // Progress Fill Widths
  progressWidths: {
    revenue: "75%",
    growth: "85%",
    default: "65%"
  }
};

export const loginStyles = {
  root: "min-h-screen bg-[#0b0a0e] text-white antialiased"
};

export const footerStyles = {
  footer: "bg-[#141416] border-t border-white/10"
};
