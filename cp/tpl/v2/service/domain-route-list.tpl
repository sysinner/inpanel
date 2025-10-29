<div id="incp-service-gateway-domain-route-list-alert"></div>

<div id="incp-service-gateway-domain-route-list"></div>

<script type="text/html" id="incp-service-gateway-domain-route-list-tpl">
  <input type="hidden" name="meta_name" value="{[=it.meta.name]}" />
  <table class="table table-hover">
    <thead>
      <tr>
        <th>Path</th>
        <th>Type</th>
        <th>Setting</th>
        <th>Action</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {[~it.routes :v]}
      <tr>
        <td>{[=v.path]}</td>
        <td>
          {[~it._type_list :tv]} {[?
          inCp.Equal(v.type,tv.type)]}{[=tv.title]}{[?]} {[~]}
        </td>
        <td>{[=v._targets]}</td>
        <td>
          {[~it._action_list :av]} {[? inCp.Equal(v.action,av.action)
          ]}{[=av.title]}{[?]} {[~]}
        </td>
        <td align="right">
          <button
            class="btn btn-sm btn-outline-dark"
            onclick="in2CpGatewayService.DomainRouteSet('{[=v.path]}')"
          >
            Setting
          </button>
        </td>
      </tr>
      {[~]}
    </tbody>
  </table>
</script>
