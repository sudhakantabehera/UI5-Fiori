sap.ui.define(
    ["ey/sd/sls/controller/BaseController",
     "sap/ui/core/routing/History"],
    function (BaseController, History) {
        return BaseController.extend("ey.sd.sls.controller.View3", {
            oRouter: null,
            onInit: function () {
                debugger;
                //Step 1: get router object
                this.oRouter = this.getOwnerComponent().getRouter();
                //Step 2: register this route
                //We attach the RMH event to a new herculis function, also pass controller object
                //to that function
                this.oRouter.getRoute("shaktiman").attachMatched(this.herculis, this);
            },
            herculis: function (oEvent) {
                debugger;
                //Step 1: extract the id
                var sIndex = oEvent.getParameter("arguments").suppId;
                //Step 2: Rebuild the path
                var sPath = "/supplier/" + sIndex;
                //Step 3: get the current view object
                var oView3 = this.getView();
                //Step 4: Bind the element
                oView3.bindElement(sPath);

                //debugger;
            },
            onBack: function(){
                //chaining in JS with same thing done to use parent to nav to view1
                const oHistory = History.getInstance();
                const sPreviousHash = oHistory.getPreviousHash();

                if (sPreviousHash !== undefined) {
                    window.history.go(-1);
                } else {
                    const oRouter = this.getOwnerComponent().getRouter();
                    oRouter.navTo("spiderman", {
                        fruitId: 0
                    }, true);
                }
            }
        })
    })