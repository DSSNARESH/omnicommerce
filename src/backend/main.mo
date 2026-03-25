import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  include MixinStorage();

  // Keep accessControlState stable to preserve upgrade compatibility
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Product = {
    id : Text;
    name : Text;
    sku : Text;
    price : Float;
    description : Text;
    category : Text;
    images : [Storage.ExternalBlob];
    stock : Nat;
    status : Text;
    createdAt : Int;
  };

  type FieldMapping = {
    systemField : Text;
    platformField : Text;
  };

  type PlatformExportTemplate = {
    id : Text;
    name : Text;
    fieldMappings : [FieldMapping];
    requiredFields : [Text];
    createdAt : Int;
  };

  type DashboardStats = {
    total : Nat;
    active : Nat;
    lowStock : Nat;
    outOfStock : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  let products = Map.empty<Text, Product>();

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.id, p2.id);
    };
  };

  let templates = Map.empty<Text, PlatformExportTemplate>();

  module PlatformExportTemplate {
    public func compare(t1 : PlatformExportTemplate, t2 : PlatformExportTemplate) : Order.Order {
      Text.compare(t1.id, t2.id);
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.add(caller, profile);
  };

  public shared (_) func addProduct(product : Product) : async Product {
    let newProduct = { product with createdAt = Time.now() };
    products.add(newProduct.id, newProduct);
    newProduct;
  };

  public shared (_) func updateProduct(product : Product) : async () {
    switch (products.get(product.id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?existingProduct) {
        let updatedProduct = {
          existingProduct with
          name = product.name;
          sku = product.sku;
          price = product.price;
          description = product.description;
          category = product.category;
          images = product.images;
          stock = product.stock;
          status = product.status;
        };
        products.add(product.id, updatedProduct);
      };
    };
  };

  public shared (_) func deleteProduct(id : Text) : async () {
    products.remove(id);
  };

  public query (_) func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query (_) func getProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query (_) func getFilteredProducts(searchQuery : ?Text, category : ?Text, status : ?Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        let matchesQuery = switch (searchQuery) {
          case (null) { true };
          case (?searchText) {
            product.name.contains(#text searchText) or product.sku.contains(#text searchText) or product.description.contains(#text searchText);
          };
        };
        let matchesCategory = switch (category) {
          case (null) { true };
          case (?cat) { product.category == cat };
        };
        let matchesStatus = switch (status) {
          case (null) { true };
          case (?stat) { product.status == stat };
        };
        matchesQuery and matchesCategory and matchesStatus;
      }
    );
  };

  public query (_) func getDashboardStats() : async DashboardStats {
    var total = 0;
    var active = 0;
    var lowStock = 0;
    var outOfStock = 0;
    products.values().toArray().forEach(
      func(product) {
        total += 1;
        if (product.status == "active") { active += 1 };
        if (product.stock < 10 and product.status != "out_of_stock") { lowStock += 1 };
        if (product.status == "out_of_stock") { outOfStock += 1 };
      }
    );
    { total; active; lowStock; outOfStock };
  };

  public shared (_) func addTemplate(template : PlatformExportTemplate) : async PlatformExportTemplate {
    let newTemplate = { template with createdAt = Time.now() };
    templates.add(newTemplate.id, newTemplate);
    newTemplate;
  };

  public shared (_) func updateTemplate(template : PlatformExportTemplate) : async () {
    switch (templates.get(template.id)) {
      case (null) { Runtime.trap("Template not found") };
      case (?existingTemplate) {
        let updatedTemplate = {
          existingTemplate with
          name = template.name;
          fieldMappings = template.fieldMappings;
          requiredFields = template.requiredFields;
        };
        templates.add(template.id, updatedTemplate);
      };
    };
  };

  public shared (_) func deleteTemplate(id : Text) : async () {
    templates.remove(id);
  };

  public query (_) func getTemplate(id : Text) : async PlatformExportTemplate {
    switch (templates.get(id)) {
      case (null) { Runtime.trap("Template not found") };
      case (?template) { template };
    };
  };

  public query (_) func getTemplates() : async [PlatformExportTemplate] {
    templates.values().toArray().sort();
  };

  public shared (_) func initialize() : async () {};
};
