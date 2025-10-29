<div id="incp-service-gateway-domain-route-set-alert"></div>

<div id="incp-service-gateway-domain-route-set-form">
  <div class="valueui-form-group">
    <label class="">Path</label>
    <div class="">
      <input
        type="text"
        class="form-control"
        name="route_path"
        value="{[=it.path]}"
      />
    </div>
  </div>

  <div class="valueui-form-group">
    <label class="">Type</label>
    <div class="">
      <select
        name="route_type"
        class="form-control"
        onchange="in2CpGatewayService.DomainRouteSetTypeOnChange(this)"
      >
        {[~it._types :v]}
        <option
          value="{[=v.type]}"
          {[?
          inCp.Equal(it.type,v.type)]}
          selected{[?]}
        >
          {[=v.title]}
        </option>
        {[~]}
      </select>
    </div>
  </div>

  <div
    id="incp-service-gateway-domain-route-set-type-pod"
    style="display: none"
  >
    <div class="valueui-form-group">
      <label class="">Pod-ID:Port</label>
      <div class="">
        <input
          type="text"
          class="form-control"
          name="route_pod_targets"
          value="{[=it._targets]}"
        />
      </div>
    </div>
  </div>

  <div
    id="incp-service-gateway-domain-route-set-type-upstream"
    style="display: none"
  >
    <div class="valueui-form-group">
      <label>IP:Port</label>
      <div>
        <p>example: 127.0.0.1:8080 or 127.0.0.2:8080;127.0.0.3:8080,...</p>
        <input
          type="text"
          class="form-control"
          name="route_upstream_targets"
          value="{[=it._targets]}"
        />
      </div>
    </div>
  </div>

  <div
    id="incp-service-gateway-domain-route-set-type-redirect"
    style="display: none"
  >
    <div class="valueui-form-group">
      <label>Redirect URL</label>
      <div>
        <input
          type="text"
          class="form-control"
          name="route_redirect_targets"
          value="{[=it._targets]}"
        />
      </div>
    </div>
  </div>

  <style>
    .incp-service-gateway-domain-route-set-action label {
      margin-right: 20px;
      font-weight: normal;
    }
  </style>

  <div class="valueui-form-group">
    <label class="">Action</label>
    <div class="incp-service-gateway-domain-route-set-action">
      {[~it._actions :av]}
      <label class="form-check form-check-inline">
        <input
          type="radio"
          name="route_action"
          value="{[=av.action]}"
          {[?
          inCp.Equal(av.action,it.action)]}
          checked{[?]}
        />
        {[=av.title]}
      </label>
      {[~]}
    </div>
  </div>
</div>
