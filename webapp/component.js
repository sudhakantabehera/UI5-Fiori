sap.ui.define(
    // Using this module
    ["sap/ui/core/UIComponent"],
    // Object name
    function name(UIComponent) {
        // Inherting sap/ui/core/UIComponent (UIComponent) with ey.sd.sls.Component
        return UIComponent.extend("ey.sd.sls.Component", {
            //    Binding manifest file
            metadata: {
                manifest: "json"
            },
            init: function () {
                //instantiate the base class constructor
                UIComponent.prototype.init.apply(this);
                //Step 1 : Get the router object from the parent class
                var oRouter = this.getRouter();
                //Step 2 : Call the initialize function of router
                //         it will scan manifest json file for routing configuration
                oRouter.initialize();
            },
            // Entry point of app
            // createContent: function () {
            // // instantiates or create object of the root App view
            // var oAppView = new sap.ui.view({
            //     id: "idAppView",
            //     viewName: "ey.sd.sls.view.App",
            //     type: "XML"
            // });

            // // Obtain the object of app container control
            // var oAppCon = oAppView.byId("idAppCon");

            // // Create objects of our newly created views
            // var oView1 = new sap.ui.view({
            //     id: "idView1",
            //     viewName: "ey.sd.sls.view.View1",
            //     type: "XML"
            // });

            // var oView2 = new sap.ui.view({
            //     id: "idView2",
            //     viewName: "ey.sd.sls.view.View2",
            //     type: "XML"
            // });

            // var oView3 = new sap.ui.view({
            //     id: "idView3",
            //     viewName: "ey.sd.sls.view.Empty",
            //     type: "XML"
            // });
            // //Step 3: fill the pages aggregation of the view --- no chaining
            // // oAppCon.addPage(oView1);
            // // oAppCon.addPage(oView2);

            // oAppCon.addMasterPage(oView1);
            // oAppCon.addDetailPage(oView3).addDetailPage(oView2);
            // return oAppView;

            // },
            destroy: function () { }
        });

    }
);