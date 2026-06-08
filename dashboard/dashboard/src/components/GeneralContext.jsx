import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";
import AnalyticsWindow from "./AnalyticsWindow";          // ← ADD

const GeneralContext = React.createContext({
  openBuyWindow:  (uid) => {},
  closeBuyWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen]           = useState(false);
  const [selectedStockUID, setSelectedStockUID]         = useState("");
  const [isSellWindowOpen, setIsSellWindowOpen]         = useState(false);
  const [selectedSellStockUID, setSelectedSellStockUID] = useState("");
  const [isAnalyticsOpen, setIsAnalyticsOpen]           = useState(false);   // ← ADD
  const [selectedAnalyticsUID, setSelectedAnalyticsUID] = useState("");      // ← ADD
  const [selectedSchemeCode, setSelectedSchemeCode]     = useState("");      // ← ADD

  const handleOpenBuyWindow  = (uid) => { setIsBuyWindowOpen(true);  setSelectedStockUID(uid); };
  const handleCloseBuyWindow = ()    => { setIsBuyWindowOpen(false); setSelectedStockUID(""); };

  const handleOpenSellWindow  = (uid) => { setIsSellWindowOpen(true);  setSelectedSellStockUID(uid); };
  const handleCloseSellWindow = ()    => { setIsSellWindowOpen(false); setSelectedSellStockUID(""); };

  // ← ADD these two handlers
  const handleOpenAnalytics  = (uid, schemeCode) => {
    setIsAnalyticsOpen(true);
    setSelectedAnalyticsUID(uid);
    setSelectedSchemeCode(schemeCode);
  };
  const handleCloseAnalytics = () => {
    setIsAnalyticsOpen(false);
    setSelectedAnalyticsUID("");
    setSelectedSchemeCode("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow:   handleOpenBuyWindow,
        closeBuyWindow:  handleCloseBuyWindow,
        openSellWindow:  handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
        openAnalytics:   handleOpenAnalytics,    // ← ADD
        closeAnalytics:  handleCloseAnalytics,   // ← ADD
      }}
    >
      {props.children}

      {/* Buy overlay + window */}
      {isBuyWindowOpen && (
        <div style={{ position:"fixed", top:0, left:0, width:"100vw", height:"100vh", backgroundColor:"rgba(0,0,0,0.4)", zIndex:99 }}
          onClick={handleCloseBuyWindow} />
      )}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} />}

      {/* Sell overlay + window */}
      {isSellWindowOpen && (
        <div style={{ position:"fixed", top:0, left:0, width:"100vw", height:"100vh", backgroundColor:"rgba(0,0,0,0.4)", zIndex:99 }}
          onClick={handleCloseSellWindow} />
      )}
      {isSellWindowOpen && <SellActionWindow uid={selectedSellStockUID} />}

      {/* Analytics overlay + window */}                  {/* ← ADD */}
      {isAnalyticsOpen && (
        <div style={{ position:"fixed", top:0, left:0, width:"100vw", height:"100vh", backgroundColor:"rgba(0,0,0,0.4)", zIndex:99 }}
          onClick={handleCloseAnalytics} />
      )}
      {isAnalyticsOpen && (
        <AnalyticsWindow
          uid={selectedAnalyticsUID}
          schemeCode={selectedSchemeCode}
          onClose={handleCloseAnalytics}
        />
      )}

    </GeneralContext.Provider>
  );
};

export default GeneralContext;